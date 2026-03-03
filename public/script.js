// Animate sections on scroll into view
const sections = document.querySelectorAll('.section');

const options = {
  threshold: 0.2
};

const observer = new IntersectionObserver(function(entries, observer) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      // Optional: unobserve after first reveal
      // observer.unobserve(entry.target);
    } else {
      // To animate again when scrolling back
      // entry.target.classList.remove('in-view');
    }
  });
}, options);

sections.forEach(section => {
  observer.observe(section);
});