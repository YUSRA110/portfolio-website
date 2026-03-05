const showMenu = (toggleId, navId) =>{
    const toggle = document.getElementById(toggleId),
    nav = document.getElementById(navId)

    if(toggle && nav){
        toggle.addEventListener('click', ()=>{
            nav.classList.toggle('show')
            toggle.classList.toggle('active')   
        })
    }
}
showMenu('nav-toggle','nav-menu')


const navLink = document.querySelectorAll('.nav__link');   

function linkAction(){
  navLink.forEach(n => n.classList.remove('active'));
  this.classList.add('active');
  moveIndicator(this);
  
  const navMenu = document.getElementById('nav-menu')
  navMenu.classList.remove('show')
  document.getElementById('nav-toggle').classList.remove('active'); 
}
navLink.forEach(n => n.addEventListener('click', linkAction));


const sr = ScrollReveal({
    origin: 'top',
    distance: '80px',
    duration: 2000,
    reset: true
});

sr.reveal('.home__title',{}); 
sr.reveal('.button',{delay: 200}); 
sr.reveal('.home__img',{delay: 400}); 
sr.reveal('.home__social-icon',{ interval: 200}); 
sr.reveal('.about__img',{}); 
sr.reveal('.about__subtitle',{delay: 400}); 
sr.reveal('.about__text',{delay: 400}); 
sr.reveal('.skills__icon-box', { interval: 150, distance: '30px' })
sr.reveal('.portfolio__img', {interval: 200})
sr.reveal('.contact__input',{interval: 200}); 

const themeButtonDesktop = document.getElementById('theme-toggle-desktop')
const themeButtonMobile = document.getElementById('theme-toggle-mobile')
const darkTheme = 'dark-theme'
const iconTheme = 'bx-sun'

const selectedTheme = localStorage.getItem('selected-theme')
const selectedIcon = localStorage.getItem('selected-icon')

const getCurrentTheme = () =>
  document.body.classList.contains(darkTheme) ? 'dark' : 'light'

const getCurrentIcon = () =>
  themeButtonDesktop.classList.contains(iconTheme) ? 'bx-sun' : 'bx-moon'

if (selectedTheme) {
  document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme)
  themeButtonDesktop.classList[selectedIcon === 'bx-sun' ? 'add' : 'remove'](iconTheme)
  themeButtonMobile.classList[selectedIcon === 'bx-sun' ? 'add' : 'remove'](iconTheme)
}

const toggleTheme = () => {
  document.body.classList.toggle(darkTheme)
  themeButtonDesktop.classList.toggle(iconTheme)
  themeButtonMobile.classList.toggle(iconTheme)
  localStorage.setItem('selected-theme', getCurrentTheme())
  localStorage.setItem('selected-icon', getCurrentIcon())
}

themeButtonDesktop.addEventListener('click', toggleTheme)
themeButtonMobile.addEventListener('click', toggleTheme)



const indicator = document.createElement('span');
indicator.classList.add('nav__indicator');
document.querySelector('.nav__list').appendChild(indicator);

function moveIndicator(link) {
  const navList = document.querySelector('.nav__list');
  const listRect = navList.getBoundingClientRect();
  const linkRect = link.getBoundingClientRect();
  indicator.style.width = linkRect.width + 'px';
  indicator.style.left = (linkRect.left - listRect.left) + 'px';
}


window.addEventListener('load', () => {
  const activeLink = document.querySelector('.nav__link.active');
  if (activeLink) {
    indicator.style.transition = 'none';
    moveIndicator(activeLink);
  
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        indicator.style.transition = '';
      });
    });
  }
});


window.addEventListener('resize', () => {
  const activeLink = document.querySelector('.nav__link.active');
  if (activeLink) moveIndicator(activeLink);
});


const sections = document.querySelectorAll('section[id]');

const scrollSpy = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLink.forEach(link => link.classList.remove('active'));
      const id = entry.target.getAttribute('id');
      const activeLink = document.querySelector(`.nav__link[href="#${id}"]`);
      if (activeLink) {
        activeLink.classList.add('active');
        moveIndicator(activeLink);
      }
    }
  });
}, { threshold: 0.4 });

sections.forEach(section => scrollSpy.observe(section));



function submitForm() {
    let valid = true;

    const name = document.getElementById('contactName');
    const email = document.getElementById('contactEmail');
    const msg = document.getElementById('contactMsg');

    ['contactName','contactEmail','contactMsg'].forEach(id => {
        document.getElementById(id).classList.remove('error');
    });
    ['nameError','emailError','msgError'].forEach(id => {
        document.getElementById(id).classList.remove('show');
    });

    if(name.value.trim() === '') {
        name.classList.add('error');
        document.getElementById('nameError').classList.add('show');
        valid = false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(email.value.trim() === '' || !emailRegex.test(email.value)) {
        email.classList.add('error');
        document.getElementById('emailError').classList.add('show');
        valid = false;
    }
    if(msg.value.trim() === '') {
        msg.classList.add('error');
        document.getElementById('msgError').classList.add('show');
        valid = false;
    }

    if(valid) {
        document.getElementById('successOverlay').classList.add('active');
        document.body.style.overflow = 'hidden';
        document.getElementById('contactForm').reset();
    }
}

function closeSuccess() {
    document.getElementById('successOverlay').classList.remove('active');
    document.body.style.overflow = '';
}

    function openLightbox(src, caption) {
        document.getElementById('lightbox-img').src = src;
        document.getElementById('lightbox-caption').textContent = caption;
        document.getElementById('lightbox').classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    function closeLightbox() {
        document.getElementById('lightbox').classList.remove('active');
        document.body.style.overflow = '';
    }
    document.addEventListener('keydown', e => { if(e.key==='Escape') closeLightbox(); });