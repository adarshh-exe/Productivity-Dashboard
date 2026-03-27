function openFeatures() {
    let smallElems = document.querySelectorAll(".elem");
    let bigElems = document.querySelectorAll(".bigElem");
    let smallElemCont = document.querySelector(".allElems")
    let back = document.querySelectorAll(".back")

    smallElems.forEach(function (elem) {
        elem.addEventListener('click', () => {
            bigElems[elem.id].style.display = 'block';
            smallElemCont.style.display = 'none';
        })
    })

    back.forEach(function (btn, index) {
        btn.addEventListener("click", () => {
            bigElems[index].style.display = 'none';
            smallElemCont.style.display = 'flex';
        })
    })
}

openFeatures();


function todoList() {
    let form = document.querySelector('.addTask form');
    let Tinput = document.querySelector('#task-input');
    let Tdesc = document.querySelector('#task-desc');
    let important = document.querySelector('#important1')

    let currentTask = [];

    if (localStorage.getItem('currentTask')) {
        currentTask = JSON.parse(localStorage.getItem('currentTask'))
    }

    function renderTask() {
        let alltasks = document.querySelector('.allTasks');
        let sum = '';
        currentTask.forEach((e, idx) => {
            sum = sum + ` <div class="task">
                        <div class="task-cont">
                            <h4 class="taskName">${e.task} <span class=${e.imp}>important</span><sapn class="desc-active"><i class="ri-arrow-down-s-fill"></i></sapn></h4>
                            <p class="task-desc">${e.detail}</p>
                        </div>
                        <button id=${idx} class="taskDone">Mark as Complete</button>
                    </div>`
        })
        alltasks.innerHTML = sum;
        localStorage.setItem('currentTask', JSON.stringify(currentTask));

        document.querySelectorAll('.taskDone').forEach((comp) => {
            comp.addEventListener('click', () => {
                currentTask.splice(comp.id, 1);
                renderTask();
            })
        })

        let taskDiv = document.querySelectorAll('.task');
        let moreButton = document.querySelectorAll('.desc-active');
        let taskActive = document.querySelectorAll('.task-desc');
        taskDiv.forEach((tskdiv, idx) => {
            tskdiv.addEventListener('click', () => {
                moreButton[idx].style.transform = moreButton[idx].style.transform === 'rotate(180deg)' ? 'rotate(0deg)' : 'rotate(180deg)';
                taskActive[idx].classList.toggle("active");
            })
        })
    }
    renderTask();

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        currentTask.push({ task: Tinput.value, detail: Tdesc.value, imp: important.checked });
        renderTask();
        Tinput.value = '';
        Tdesc.value = '';
        important.checked = false;
    })

}

todoList();


function dailyPlanner() {
    let hours = Array.from({ length: 18 }, function (elem, idx) {
        return `${6 + idx}:00 - ${7 + idx}:00`;
    })

    let wholeDaySum = '';
    let tsknmOBJ = JSON.parse(localStorage.getItem('tsknmOBJ')) || {};

    hours.forEach((elem, idx) => {
        let savedData = tsknmOBJ[idx] || '';
        wholeDaySum = wholeDaySum + `<div class="plan-hour">
                    <p class="time">${elem}</p>
                    <input id=${idx} class="dayplanner-taskname" type="text" placeholder=".." value=${savedData}>
                </div>`
    })

    var dayPlanner = document.querySelector('.planner-mainCont');

    dayPlanner.innerHTML = wholeDaySum;

    let dayPlanTaskName = document.querySelectorAll('.dayplanner-taskname');

    dayPlanTaskName.forEach((elem) => {
        elem.addEventListener('input', () => {
            tsknmOBJ[elem.id] = elem.value;
            localStorage.setItem('tsknmOBJ', JSON.stringify(tsknmOBJ))
        })
    })

}

dailyPlanner();


function motivationPage() {
    let motivationalQuote = document.querySelector(".motivationQuote p");
    let Author = document.querySelector(".motivationAuthor p");

    async function fetchQuote() {
        try {
            let quote = await fetch("https://dummyjson.com/quotes/random");
            let data = await quote.json();
            motivationalQuote.innerHTML = data.quote;
            Author.innerHTML = `~${data.author}`;
        } catch (error) {
            console.log(error);
        }
    }

    fetchQuote();
}

motivationPage();


function PomodoroPage() {
    let startButton = document.querySelector('.start-timer');
    let stopButton = document.querySelector('.end-timer');
    let resetButton = document.querySelector('.reset-timer');
    let timer = document.querySelector('.pomo-timer h1');
    let heading = document.querySelector('.pomo-timer h3');
    let intervalController = null;
    let isRunning = false;
    let isWorkSession = true;
    let totalSeconds = 25 * 60;
    let totalSessions = 1;

    function uptimer() {
        let minutes = Math.floor(totalSeconds / 60);
        let seconds = totalSeconds % 60;
        timer.innerHTML = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    }

    uptimer();

    function startTimer() {
        clearInterval(intervalController);
        if (isWorkSession) {
            totalSeconds = 25 * 60;
            heading.innerHTML = 'Work';
            heading.style.backgroundColor = 'rgb(175, 40, 40)';
        }
        else {
            if (totalSessions % 3 === 0) {
                totalSeconds = 15 * 60;
                heading.innerHTML = 'Long Break';
                heading.style.backgroundColor = 'rgb(76, 175, 40)';
            }
            else {
                heading.innerHTML = 'Short Break';
                totalSeconds = 5 * 60;
                heading.style.backgroundColor = 'rgb(40, 99, 175)';
            }
        }
        startButton.innerHTML = 'Pause';

        intervalController = setInterval(() => {
            if (totalSeconds > 0) {
                totalSeconds--;
                uptimer();
                stopButton.style.display = 'block';
            }
            else {
                clearInterval(intervalController);
                isWorkSession = isWorkSession === false ? true : false;
                if (isWorkSession == true) totalSessions++;
                startButton.innerHTML = 'Start'
                resetTimer();
                isRunning = false;
                stopButton.style.display = 'none';
            }
        }, 1000);
    }

    function pauseTimer() {
        clearInterval(intervalController);
        uptimer();
        startButton.innerHTML = 'Start';
    }

    startButton.addEventListener('click', () => {
        if (isRunning) {
            pauseTimer();
            isRunning = false;
        } else {
            startTimer();
            isRunning = true;
        }
    })

    function endTimer() {
        clearInterval(intervalController);
        totalSeconds = 0;
        uptimer();
        startButton.innerHTML = 'Start';
        isWorkSession = isWorkSession === false ? true : false;
        if (isWorkSession == true) totalSessions++;
        isRunning = false;
        resetTimer();
    }

    function resetTimer() {
        if (startButton.style.display === 'none') {
            stopButton.style.display = 'block';
        }
        clearInterval(intervalController);
        if (isWorkSession) {
            totalSeconds = 25 * 60;
            heading.innerHTML = 'Work';
            heading.style.backgroundColor = 'rgb(175, 40, 40)';
        }
        else {
            if (totalSessions % 3 === 0) {
                totalSeconds = 15 * 60;
                heading.innerHTML = 'Long Break';
                heading.style.backgroundColor = 'rgb(76, 175, 40)';
            }
            else {
                heading.innerHTML = 'Short Break';
                totalSeconds = 5 * 60;
                heading.style.backgroundColor = 'rgb(40, 99, 175)';
            }
        }
        uptimer();
        startButton.innerHTML = 'Start';
        isRunning = false;
    }

    stopButton.addEventListener('click', endTimer);
    resetButton.addEventListener('click', resetTimer);
}

PomodoroPage();


function dailyGoals() {
    let addGoalCard = document.querySelector('.primary-card');
    let overlay = document.querySelector('.overlay');
    let popupDialogue = document.querySelector('.goal-popup');
    let goalInput = document.querySelector('.goalInput');
    let addBtn = document.querySelector('.addGoal');
    let cancelBtn = document.querySelector('.cancelGoal');
    let goalCont = document.querySelector('.goal-cont');

    let goals = localStorage.getItem('goals') ? JSON.parse(localStorage.getItem('goals')) : [];

    function openPopup() {
        overlay.style.display = 'block';
        popupDialogue.style.display = 'flex';
        goalInput.focus();
    }

    function closePopup() {
        overlay.style.display = 'none';
        popupDialogue.style.display = 'none';
        goalInput.value = '';
    }

    function renderGoals() {
        document.querySelectorAll('.goal-card').forEach(c => c.remove());

        goals.forEach((goal, idx) => {
            let card = document.createElement('div');
            card.classList.add('card', 'goal-card');
            card.innerHTML = `
            <p>${goal}</p>
            <button class="delete-goal" data-id="${idx}"><i class="ri-delete-bin-line"></i></button>
        `;
            goalCont.appendChild(card);

            card.querySelector('.delete-goal').addEventListener('click', () => {
                goals.splice(idx, 1);
                localStorage.setItem('goals', JSON.stringify(goals));
                renderGoals();
            });
        });
    }

    function addGoalFunc() {
        if (goalInput.value.trim() === '') return;
        goals.push(goalInput.value.trim());
        localStorage.setItem('goals', JSON.stringify(goals));
        renderGoals();
        closePopup();
    }

    goalInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') addGoalFunc();
        if (e.key === 'Escape') closePopup();
    })

    addGoalCard.addEventListener('click', openPopup);
    addBtn.addEventListener('click', addGoalFunc);
    cancelBtn.addEventListener('click', closePopup);
    overlay.addEventListener('click', closePopup);

    renderGoals();
}

dailyGoals();

function frontDashboard() {
    let time = document.querySelector('.time');
    let date = document.querySelector('.date');
    let city = document.querySelector('.city');
    let finalData = null;
    let cityName = 'Ranchi';

    async function getWeatherDetails() {
        let apiKey = "ed83fb9c954c64df2d213870b34939d6";
        let url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;
        let rawdata = await fetch(url);
        finalData = await rawdata.json();
        updateTemp();
    }
    getWeatherDetails();

    let dateNtime = null;
    function Timenow() {
        const Weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
        const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
        dateNtime = new Date();
        time.innerHTML = `${Weekdays[dateNtime.getDay()]}, ${(dateNtime.getHours()).toString().padStart(2, '0')}:${(dateNtime.getMinutes()).toString().padStart(2, '0')}:${(dateNtime.getSeconds()).toString().padStart(2, '0')}`;
        city.innerHTML = `${cityName}`;

        let d_date = dateNtime.getDate().toString().padStart(2, '0');
        let d_month = months[dateNtime.getMonth()];
        let d_year = dateNtime.getFullYear();

        date.innerHTML = `${d_month} ${d_date}, ${d_year}`;
    }
    setInterval(() => {
        Timenow();
    }, 1000);


    function updateTemp() {
        let temperature = document.querySelector('.temperature');
        let weather = document.querySelector('.weather');
        let humidity = document.querySelector('.humidity');
        let wind = document.querySelector('.wind');
        temperature.innerHTML = `${finalData.main.temp} °C`;
        weather.innerHTML = `${finalData.weather[0].main}`;
        humidity.innerHTML = `Humidity : ${finalData.main.humidity}%`;
        wind.innerHTML = `Wind : ${finalData.wind.speed} m/s`;
    }
}
frontDashboard();

function changeTheme() {
    let rootelem = document.documentElement;
    let flag = 1;
    let themeChanger = document.querySelector('.themeChanger');

    themeChanger.addEventListener('click', () => {
        if (flag == 0) {
            rootelem.style.setProperty('--dark-first', '#061E29');
            rootelem.style.setProperty('--dark-second', '#153b4d');
            rootelem.style.setProperty('--dark-third', '#5F9598');
            rootelem.style.setProperty('--dark-fourth', '#F3F4F4');
            rootelem.style.setProperty('--hover-dark-button', '#18465c');
            rootelem.style.setProperty('--dark-third-hover', '#4e7a7c');
            flag = 1;
        }
        else if (flag == 1) {
            rootelem.style.setProperty('--dark-first', '#B6AE9F');
            rootelem.style.setProperty('--dark-second', '#C5C7BC');
            rootelem.style.setProperty('--dark-third', '#DEDED1');
            rootelem.style.setProperty('--dark-fourth', '#000');
            rootelem.style.setProperty('--hover-dark-button', '#d8dad2');
            rootelem.style.setProperty('--dark-third-hover', '#e1e1d4');
            flag = 2;
        }
        else if (flag == 2) {
            rootelem.style.setProperty('--dark-first', '#222831');
            rootelem.style.setProperty('--dark-second', '#393E46');
            rootelem.style.setProperty('--dark-third', '#948979');
            rootelem.style.setProperty('--dark-fourth', '#DFD0B8');
            rootelem.style.setProperty('--hover-dark-button', '#494f59');
            rootelem.style.setProperty('--dark-third-hover', '#b4a794');
            flag = 0;
        }
    })
}
changeTheme();