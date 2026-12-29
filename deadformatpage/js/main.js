const works = document.querySelector('#worksCont');
const legend = document.querySelector('#legend');
const closeBtn = document.querySelector('.closeButton');
const notepadTitle = document.querySelector('#notepadTitle');

function openProject(){
    works.classList.add('isOpen');
    legend.classList.add('prSelected')
    notepadTitle.textContent = 'legend.txt';
}
legend.addEventListener('click', openProject);

function closeProject(){
    works.classList.remove('isOpen');
    legend.classList.remove('prSelected');
    notepadTitle.textContent ='WORKS.txt';
}
closeBtn.addEventListener('click', closeProject);