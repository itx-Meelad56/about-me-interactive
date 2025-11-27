
let data = [
    {
        name: 'History',
        history: `I started my coding journey in 2023.
First, I learned HTML and CSS to build websites.
Then, I moved to JavaScript to make them interactive.
Every day I practice to become a better developer.`,
        imgUrl: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80'
    },
    {
        name: 'Vision',
        vision: `Current version: v1.2.0
Improved UI with interactive buttons.
Added content sections for History, Version, and Goals.
Continuously updating as I learn new skills.`,
        imgUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80'
    },
    {
        name: 'Goals',
        goals: `Become a MERN stack developer.
Build real-world projects for practice.
Master JavaScript and modern frameworks.
Contribute to open-source and grow professionally.`,
        imgUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80'
    }
]

let content = document.getElementById('content')
let historyBtn = document.getElementById('historyBtn')
let visionBtn = document.getElementById('visionBtn')
let goalsBtn = document.getElementById('goalsBtn')
let img = document.getElementById('img')

function personContent(name, para, imgUrl, activeBtn) {
    content.innerHTML = ''
    img.src = imgUrl
    let h2 = document.createElement('h2')
    h2.textContent = name
    let p = document.createElement('p')
    p.textContent = para
    p.classList.add('contentP')
    content.appendChild(h2)
    content.appendChild(p)
    historyBtn.classList.remove('active')
    visionBtn.classList.remove('active')
    goalsBtn.classList.remove('active')

    activeBtn.classList.add('active')
}

personContent(data[0].name, data[0].history, data[0].imgUrl, historyBtn)

historyBtn.addEventListener('click', () => {
    personContent(data[0].name, data[0].history, data[0].imgUrl, historyBtn)
})


visionBtn.addEventListener('click', () => {
    personContent(data[1].name, data[1].vision, data[1].imgUrl, visionBtn)
})


goalsBtn.addEventListener('click', () => {
    personContent(data[2].name, data[2].goals, data[2].imgUrl, goalsBtn)
})


