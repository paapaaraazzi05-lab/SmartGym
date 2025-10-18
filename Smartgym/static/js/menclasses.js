function addMonthsToISO(dateStr, months) {
  const d = new Date(dateStr + 'T00:00:00');
  const day = d.getDate();
  d.setMonth(d.getMonth() + months);
  if (d.getDate() !== day) d.setDate(0);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

document.addEventListener('DOMContentLoaded', function() {
  const start = document.getElementById('membership_start_men');
  const plan = document.getElementById('plan_men');
  const end = document.getElementById('membership_end_men');
  const grace = document.getElementById('grace_men');
  const payment = document.getElementById('payment_men');
  const form = document.getElementById('joinFormMen');
  const generateBtn = document.getElementById('generatePDF');
  const backBtn = document.getElementById('backDashboard');
  const trainerField = document.getElementById('trainer_select_men');

  const priceMap = { '1m': 1200, '3m': 3200, '6m': 5800, '12m': 11000 };
  start.value = new Date().toISOString().slice(0, 10);

  function updateFromPlan() {
    const months = parseInt(plan.options[plan.selectedIndex]?.dataset?.months || 0, 10);
    if (!months) {
      end.value = '';
      grace.value = 0;
      payment.value = '';
      return;
    }
    end.value = addMonthsToISO(start.value, months);
    grace.value = (months >= 6) ? 5 : 0;
    payment.value = priceMap[plan.value] || '';
  }

  plan.addEventListener('change', updateFromPlan);
  start.addEventListener('change', updateFromPlan);

  // Persist trainer selection
  const selectedTrainer = localStorage.getItem('selectedTrainer');
  if (selectedTrainer) trainerField.value = selectedTrainer;
  trainerField.addEventListener('change', () => {
    localStorage.setItem('selectedTrainer', trainerField.value);
  });

  // Submit form
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    alert("Form submitted successfully!");
    generateBtn.disabled = false;
  });

  // Back button (always works)
  backBtn.addEventListener('click', function() {
    // Keep username in localStorage
    window.location.href = "/dashboard/";
  });

  // Generate PDF
  generateBtn.addEventListener('click', function() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const name = document.getElementById('name_men').value || 'N/A';
    const mobile = document.getElementById('mobile_men').value || 'N/A';
    const planVal = plan.options[plan.selectedIndex]?.text || 'N/A';
    const startDate = start.value;
    const endDate = end.value;
    const price = payment.value || '0';
    const id = 'GYM-' + Date.now();

    doc.setFontSize(18);
    doc.text("Gym Membership Details", 60, 20);
    doc.setFontSize(12);
    doc.text(`Member ID: ${id}`, 20, 40);
    doc.text(`Name: ${name}`, 20, 50);
    doc.text(`Mobile: ${mobile}`, 20, 60);
    doc.text(`Plan: ${planVal}`, 20, 70);
    doc.text(`Start Date: ${startDate}`, 20, 80);
    doc.text(`End Date: ${endDate}`, 20, 90);
    doc.text(`Price: ₹${price}`, 20, 100);

    const qrContainer = document.createElement("div");
    new QRCode(qrContainer, { text: id, width: 100, height: 100, correctLevel: QRCode.CorrectLevel.H });
    const qrCanvas = qrContainer.querySelector("canvas");
    if (qrCanvas) {
      const qrImg = qrCanvas.toDataURL("image/png");
      doc.addImage(qrImg, "PNG", 150, 40, 40, 40);
    }

    doc.output('dataurlnewwindow');
  });
});
