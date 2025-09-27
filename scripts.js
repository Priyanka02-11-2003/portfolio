function downloadResume(e){
e.preventDefault();
const resumeUrl = 'priyanka.pdf'; // Replace with the actual path to your resume
window.open(resumeUrl, '_blank') || (location.href = 'mailto:priyankalanjewar442@gmail.com?subject=Resume Request');
}


// Smooth scroll for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
anchor.addEventListener('click', function (e) {
e.preventDefault();
const targetId = this.getAttribute('href').substring(1);
const target = document.getElementById(targetId);
if (target) {
window.scrollTo({
top: target.offsetTop - 20,
behavior: 'smooth'
});
}
});
});