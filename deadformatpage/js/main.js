const works = document.querySelector('#worksCont');
const projectIcon = document.querySelectorAll('.projectIcon');
const closeBtn = document.querySelector('.closeButton');
const notepadTitle = document.querySelector('#notepadTitle');
const projectTitle = document.querySelector('#projectT');
const thumbnailGroup = document.querySelector('.projectThumb');
const mainImage = document.querySelector('.mainImg');
const notepadContent = document.querySelector('.projectBlurb');

const projects = {
    legend:{
        name: 'legend',
        title: 'A Tale About the Legend - Cassette',
        category: 'Physical Media Design',
        year: '2022',
        desc: 'Cassette design for my favorite album of 2022. \n\nA \'double\' concept pairing x-rays and old Korean books. Contrast between new and old, black and white, experimental and traditional.',
        img: ['assets/KakaoTalk_20261229_124645015_05.jpg', 'assets/KakaoTalk_20261229_124645015_04.jpg', 'assets/KakaoTalk_20261229_124645015_03.jpg','assets/KakaoTalk_20261229_124645015_07.jpg','assets/KakaoTalk_20261229_124645015.jpg']
    },
    ex2:{
        name: 'example',
        title: 'ex',
        category: 'ex',
        year: 'ex',
        desc: 'ex',
        img:['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCFpNMYcP9QIDKgoxZxrFlUKMr7pb_zecgXqE-U0mTDWpgaN7DbcpK1YjE&s=10']
    }
}


function openProject(id){
    const pr = projects[id];
    const selectedPr = document.querySelector('.prSelected')
    const projectSl = document.querySelector(`#${id}`);
    works.classList.add('isOpen');
    if (selectedPr != null){selectedPr.classList.remove('prSelected');};
    projectSl.classList.add('prSelected');
    notepadTitle.textContent = `${pr.name}.txt`;
    projectTitle.textContent = `${pr.name}.png`
    notepadContent.textContent = `${pr.title} \n\n ${pr.category} / ${pr.year} \n\n DESCRIPTION \n\n ${pr.desc}`


                        /* A Tale About the Legend - Cassette
                        <br><br>
                        Physical Media Design / 2022
                        <br><br>
                        DESCRIPTION <br><br>
                        Cassette design for my favorite album of 2022.
                        <br><br>
                        A 'double' concept pairing x-rays and old Korean books. Contrast between new and old, black and white, experimental and traditional.
                        <br><br>
                        LINKS <br><br>
                        <a href="">[PERSONAL POST]</a> <a href="">[DESIGN ACCOUNT POST]</a> */

    mainImage.src = pr.img[0];
    thumbnailGroup.innerHTML = '';
    pr.img.forEach(function(path, index){
        const img = document.createElement('img');
        img.src = path;
        img.classList.add('thumbImg');
        if(index == 0){img.classList.add('thSelected')}
        thumbnailGroup.appendChild(img);


        img.addEventListener('click', function(){
            const selectedThumb = document.querySelector('.thSelected');
            mainImage.src = img.src;
            selectedThumb.classList.remove('thSelected');
            img.classList.add('thSelected');
        })
    })

}
    projectIcon.forEach(function(project){
        project.addEventListener('click', function(){
            openProject(project.id)
        })
    })

function closeProject(){
    const selectedPr = document.querySelector('.prSelected')
    works.classList.remove('isOpen');
    selectedPr.classList.remove('prSelected');
    notepadTitle.textContent ='WORKS.txt';
}
closeBtn.addEventListener('click', closeProject);

