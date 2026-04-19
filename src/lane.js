async function getRandomLane() {
    let rand = Math.random();
    let result = "";

    switch(true) {
        case (rand < 0.25):
            result = 1;
            break;
        case (rand < 0.5):
            result = 2;
            break;
        case (rand < 0.75):
            result = 3;
            break;
        default:
            result = 4;
    }    
    return result;
}

export { getRandomLane };