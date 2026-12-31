const themeButton = document.querySelector('#themeBtn');
const langButton = document.querySelector('#langBtn');

const works = document.querySelector('#worksCont');
const projectIcon = document.querySelectorAll('.projectIcon');
const closeBtn = document.querySelector('.closeButton');
const notepadTitle = document.querySelector('#notepadTitle');
const projectTitle = document.querySelector('#projectT');
const thumbnailGroup = document.querySelector('.projectThumb');
const mainImage = document.querySelector('.mainImg');
const notepadContent = document.querySelector('.projectBlurb');

const albumButton = document.querySelectorAll('.archiveAlbums')
const albumTitle = document.querySelector('.albumName');
const albumArtist = document.querySelector('.albumArtist');
const albumCover = document.querySelector('.albumArt img');
const albumRel = document.querySelector('.release');
const albumGenre = document.querySelector('.genre');
const albumFav = document.querySelector('.trackTitle');
const albumLyric = document.querySelector('.trackLyric');
const albumVer = document.querySelector('.reviewVerdict');
const albumIcon = document.querySelector('.reviewIcon span');
const albumReview = document.querySelector('.reviewContent');

const projects = {
    legend:{
        name: 'legend',
        title: 'A Tale About the Legend - Cassette',
        category: 'Physical Media Design',
        year: '2022',
        desc: 'Cassette design for my favorite album of 2022. \n\nA \'double\' concept pairing x-rays and old Korean books. Contrast between new and old, black and white, experimental and traditional.',
        img: ['assets/KakaoTalk_20261229_124645015_05.jpg', 'assets/KakaoTalk_20261229_124645015_04.jpg', 'assets/KakaoTalk_20261229_124645015_03.jpg','assets/KakaoTalk_20261229_124645015_07.jpg','assets/KakaoTalk_20261229_124645015.jpg'],
        links:[{title:'PERSONAL POST', url: '#'},
            {title:'DESIGN ACCOUNT POST', url:'#'}
        ]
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

const albums ={
    byproduct:{
        title: 'Byproduct',
        artist: 'Khundi Panda',
        cover: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS55zPjiN7C0Yp7GlCS-ZrWQ-0nuYa7FddcvegQ6JO8torq1dODL40nlsYL&s=10',
        release: '2018.05.14',
        genre: 'Korean Hip-Hop',
        favTrack: 'Thirst',
        lyric:`목 막힐 때 이 노래를 틀어줘
위로가 될 일은 절대 없어`,
        verdict: 'Forever on Repeat',
        verdictIcon: 'autorenew',
        review: `This mixtape still brings me back to the worst time of my life.
And I'll still never be able to articulate how I truly feel about it.`
    },
    legend:{
        title: 'A Tale About The Legend',
        artist: 'Son Simba, Viann',
        cover: 'https://i.namu.wiki/i/uDXnH5s69LG49w3a58j7nm8ev5I3_rugqEPYBmN55wVJ8SbZ5vuSy7YZdhZMVF5PerDOLknU4mg8ed1trlBB9g.webp',
        release: '2021.06.27',
        genre: 'Korean Hip-Hop',
        favTrack: 'Become a Ghoul',
        lyric:`별만 바라보다 멀어버린 눈
그게 귀신`,
        verdict: 'Eye Opening',
        verdictIcon: 'preview',
        review: `Changed how I perceived Son Simba as a rapper.
Viann's melding of electronic and traditional Korean sounds is insane.`
    }
}

themeButton.addEventListener('click', function(){
    const isOn = themeButton.classList.toggle('on');
    themeButton.textContent = isOn ? `\u{1F315}` : `\u{1F311}` ;
})
langButton.addEventListener('click', function(){
    const isOn = langButton.classList.toggle('on');
    langButton.textContent = isOn ? `\u{1F1F0}\u{1F1F7}` : `\u{1F310}` ;
})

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
    if(pr.links != null){
        notepadContent.append(`\n\nLINKS\n\n`);
        pr.links.forEach(function(link){
            let notepadLink = document.createElement('a');
            notepadLink.textContent = `[${link.title}]`;
            notepadLink.href = link.url;
            notepadContent.append(notepadLink,' ')
        })
    }

    mainImage.src = pr.img[0];
    thumbnailGroup.innerHTML = '';
    pr.img.forEach(function(path, index){
        const img = document.createElement('img');
        img.src = path;
        img.classList.add('thumbImg');
        if(index == 0){img.classList.add('thSelected')}
        thumbnailGroup.appendChild(img);


        img.addEventListener('click', function(){
            const selectedThumb = thumbnailGroup.querySelector('.thSelected');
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

albumButton.forEach(function(button){
    button.addEventListener('click', function(){
        const selAlb = document.querySelector('.selectedAlbum');
        if (selAlb !== button) {
        selAlb?.classList.remove('selectedAlbum');
        button.classList.add('selectedAlbum');
        openAlbum(button);
        }
    })
})

function openAlbum(button){
    const selectedAlbum = button.id.replace('archive','').toLowerCase();
    const albumInfo = albums[selectedAlbum];

    albumArtist.textContent = albumInfo.artist;
    albumTitle.textContent = albumInfo.title;
    albumCover.src = albumInfo.cover;
    albumRel.textContent = albumInfo.release;
    albumGenre.textContent = albumInfo.genre;
    albumFav.textContent = albumInfo.favTrack;
    albumLyric.textContent = albumInfo.lyric;
    albumVer.textContent = albumInfo.verdict;
    albumReview.textContent = albumInfo.review;
    albumIcon.textContent = albumInfo.verdictIcon;

}
