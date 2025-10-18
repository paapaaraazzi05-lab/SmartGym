document.addEventListener('DOMContentLoaded', function() {
  const modal = document.getElementById('trainerModal');
  const closeBtn = document.querySelector('.close');

  const trainerName = document.getElementById('trainerName');
  const trainerSpec = document.getElementById('trainerSpec');
  const trainerExp = document.getElementById('trainerExp');
  const trainerBio = document.getElementById('trainerBio');
  const trainerImg = document.getElementById('trainerImg');
  const allotBtn = document.getElementById('allotTrainerBtn');

  // Show modal on clicking trainer
  document.querySelectorAll('.trainer-card').forEach(card => {
    card.querySelector('.view-btn').addEventListener('click', () => {
      trainerName.textContent = card.dataset.name;
      trainerSpec.textContent = card.dataset.spec;
      trainerExp.textContent = card.dataset.exp;
      trainerBio.textContent = card.dataset.bio;
      trainerImg.src = card.querySelector('img').src;

      modal.style.display = 'block';
    });
  });

  // Close modal
  closeBtn.addEventListener('click', () => modal.style.display = 'none');
  window.addEventListener('click', e => {
    if (e.target == modal) modal.style.display = 'none';
  });

  // Handle Trainer Allotment
  allotBtn.addEventListener('click', function() {
    const selectedTrainer = trainerName.textContent;
    alert(`✅ Trainer "${selectedTrainer}" has been allotted successfully!`);

    // Optional: store trainer in localStorage (to show on membership form)
    localStorage.setItem('selectedTrainer', selectedTrainer);

    modal.style.display = 'none';
  });
});
