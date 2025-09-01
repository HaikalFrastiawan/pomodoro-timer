const moment = require('moment');
const notifier = require('node-notifier');
const argTime = process.argv.slice(2)

const POMODORO_DURATION = Number(argTime[0]) 
const BREAK_DURATION = Number(argTime[1]) 

let remainingTime = 0;
let isWorking = true;

function formattingTime(totalSecond){
    const duration = moment.duration(totalSecond, 'seconds');
    const hour = duration.hours().toString().padStart(2, '0');
    const minutes = duration.minutes().toString().padStart(2, '0');
    const seconds = duration.seconds().toString().padStart(2, '0');

    return `${hour}:${minutes}:${seconds}`;
}

function startTimer(duration){
    isWorking = (duration === POMODORO_DURATION);
    remainingTime = duration * 60;

    const timer = setInterval(() =>{
        remainingTime--;

        const formattedTime = formattingTime(remainingTime);
        console.log(`${isWorking ? "work" : "break"}: ${formattedTime}`);

        if (remainingTime === 0 ){
            clearInterval(timer);
            notifier.notify({
                title: isWorking ? "Work session finished!" : "Break finished!",
                message: isWorking ? "Good work! Time for a break." : "Break over! Back to work.",
                sound: true,
                wait: true
            });
            startTimer(isWorking ? BREAK_DURATION : POMODORO_DURATION);
        }
    }, 1000)
}

startTimer(POMODORO_DURATION);
