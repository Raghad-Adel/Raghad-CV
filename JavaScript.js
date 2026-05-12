document.addEventListener('DOMContentLoaded', ()=>{

    const sections = document.querySelectorAll('.cv-section');

    const observer = new IntersectionObserver((entries)=>{

        entries.forEach((entry)=>{

            if(entry.isIntersecting){

                entry.target.classList.add('visible');

            }

            else{

                entry.target.classList.remove('visible');

            }

        });

    });

    sections.forEach((section)=>{

        observer.observe(section);

    });

});