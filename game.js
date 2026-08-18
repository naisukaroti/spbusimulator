const canvas =
    document.getElementById("canvas");

const ctx =
    canvas.getContext("2d");

ctx.imageSmoothingEnabled = false;


/* =========================================
   WORLD
========================================= */

const W = 360;
const H = 640;

canvas.width = W;
canvas.height = H;


/* =========================================
   GAME STATE
========================================= */

let money = 8500000;

let profitToday = 0;

let revenueToday = 0;

let costToday = 0;

let customers = 0;

let totalCustomers = 0;

let totalSales = 0;

let level = 1;

let pertaliteStock = 1840;

let pertalitePrice = 10500;

let gameTime = 7.5;

let day = 1;

let lastTime =
    performance.now();

let transactionList = [];


/* =========================================
   COLORS
========================================= */

const vehicleColors = [

    "#d94d43",
    "#3e79b5",
    "#e3b431",
    "#5c636b",
    "#4e9a72",
    "#b96947",
    "#8069a7",
    "#eeeeee"

];


const vehicleTypes = [

    "CITY CAR",
    "SUV",
    "HATCHBACK",
    "SEDAN",
    "MPV"

];


/* =========================================
   SPBU CARS
========================================= */

const vehicles = [];


const pumpPositions = [

    {
        x: 82,
        y: 245
    },

    {
        x: 138,
        y: 245
    },

    {
        x: 194,
        y: 245
    },

    {
        x: 250,
        y: 245
    }

];


let pumpSlots = [

    null,
    null,
    null,
    null

];


/* =========================================
   ROAD TRAFFIC
========================================= */

const trafficCars = [];


const trafficColors = [

    "#d94d43",
    "#3e79b5",
    "#e3b431",
    "#5c636b",
    "#4e9a72",
    "#b96947",
    "#8069a7",
    "#eeeeee"

];


/* =========================================
   DRAW HELPERS
========================================= */

function rect(
    x,
    y,
    w,
    h,
    color
){

    ctx.fillStyle =
        color;

    ctx.fillRect(
        Math.floor(x),
        Math.floor(y),
        Math.floor(w),
        Math.floor(h)
    );

}


function pixel(
    x,
    y,
    color
){

    rect(
        x,
        y,
        2,
        2,
        color
    );

}


/* =========================================
   GRASS
========================================= */

function drawGrass(){

    rect(
        0,
        0,
        W,
        H,
        "#4e7045"
    );


    for(
        let y = 0;
        y < 480;
        y += 8
    ){

        for(
            let x = 0;
            x < W;
            x += 8
        ){

            const seed =
                (x * 13 + y * 7) % 17;


            if(seed < 4){

                pixel(
                    x + 2,
                    y + 2,

                    seed % 2 === 0
                    ? "#5d804d"
                    : "#45643d"
                );

            }

        }

    }

}


/* =========================================
   ROAD
========================================= */

function drawRoad(){

    /* sidewalk */

    rect(
        0,
        455,
        W,
        25,
        "#aaa89e"
    );


    rect(
        0,
        455,
        W,
        4,
        "#d0cec3"
    );


    for(
        let x = 0;
        x < W;
        x += 18
    ){

        rect(
            x,
            470,
            9,
            2,
            "#8d8c84"
        );

    }


    /* road */

    rect(
        0,
        480,
        W,
        160,
        "#292d31"
    );


    /* road edge */

    rect(
        0,
        480,
        W,
        5,
        "#777873"
    );


    /* center markings */

    for(
        let x = -20;
        x < W;
        x += 55
    ){

        rect(
            x,
            545,
            32,
            4,
            "#d5c36f"
        );

    }


    /* road texture */

    for(
        let i = 0;
        i < 60;
        i++
    ){

        const x =
            (i * 47) % W;

        const y =
            495 + ((i * 31) % 130);

        rect(
            x,
            y,
            2,
            1,
            "#3b3f42"
        );

    }

}


/* =========================================
   SPBU
========================================= */

function drawStation(){

    /* property */

    rect(
        38,
        82,
        284,
        390,
        "#85837a"
    );


    /* pavement */

    rect(
        48,
        166,
        264,
        286,
        "#696b68"
    );


    /* =====================================
       MINIMARKET
    ====================================== */

    rect(
        62,
        92,
        118,
        62,
        "#e4ded0"
    );


    rect(
        57,
        85,
        128,
        9,
        "#25292b"
    );


    rect(
        62,
        92,
        118,
        8,
        "#d94e42"
    );


    /* glass */

    rect(
        70,
        106,
        100,
        32,
        "#496d79"
    );


    rect(
        75,
        109,
        28,
        3,
        "#79a3aa"
    );


    rect(
        111,
        109,
        38,
        3,
        "#79a3aa"
    );


    /* door */

    rect(
        112,
        130,
        22,
        24,
        "#29383d"
    );


    /* shop sign */

    rect(
        69,
        99,
        65,
        7,
        "#e4b12e"
    );


    rect(
        74,
        101,
        21,
        3,
        "#ffffff"
    );


    /* =====================================
       CANOPY SHADOW
    ====================================== */

    rect(
        51,
        173,
        260,
        102,
        "#47494a"
    );


    /* =====================================
       CANOPY
    ====================================== */

    rect(
        47,
        164,
        270,
        67,
        "#ece9df"
    );


    rect(
        47,
        164,
        270,
        8,
        "#d74c41"
    );


    rect(
        47,
        172,
        270,
        5,
        "#e4b12c"
    );


    /* =====================================
       SUPPORTS
    ====================================== */

    const supports = [

        60,
        123,
        186,
        249,
        306

    ];


    supports.forEach(
        x => {

            rect(
                x,
                228,
                6,
                55,
                "#dedbd1"
            );

        }
    );


    /* =====================================
       PUMPS
    ====================================== */

    pumpPositions.forEach(
        (pump, i) => {

            drawPump(
                pump,
                i
            );

        }
    );


    /* =====================================
       PARKING
    ====================================== */

    for(
        let x = 52;
        x < 310;
        x += 34
    ){

        rect(
            x,
            340,
            2,
            58,
            "#a4a5a2"
        );

    }


    rect(
        48,
        398,
        264,
        3,
        "#4d504f"
    );


    /* =====================================
       PRICE BOARD
    ====================================== */

    drawPriceBoard();


    /* =====================================
       ENTRANCE
    ====================================== */

    rect(
        100,
        433,
        160,
        22,
        "#424547"
    );


    rect(
        105,
        436,
        150,
        3,
        "#d6c56d"
    );

}


/* =========================================
   PUMP
========================================= */

function drawPump(
    p,
    i
){

    const x =
        p.x;

    const y =
        p.y;


    /* shadow */

    rect(
        x + 3,
        y + 4,
        30,
        20,
        "rgba(0,0,0,.35)"
    );


    /* body */

    rect(
        x,
        y,
        30,
        20,
        "#dedbd2"
    );


    /* red top */

    rect(
        x,
        y,
        30,
        5,
        "#d94c42"
    );


    /* display */

    rect(
        x + 6,
        y + 6,
        18,
        7,
        "#24282a"
    );


    /* green display */

    rect(
        x + 8,
        y + 8,
        7,
        2,
        "#62bd79"
    );


    /* yellow display */

    rect(
        x + 17,
        y + 8,
        5,
        2,
        "#e4b12d"
    );


    /* buttons */

    rect(
        x + 6,
        y + 15,
        5,
        3,
        "#e3b12d"
    );


    rect(
        x + 18,
        y + 15,
        5,
        3,
        "#4b86b5"
    );


    /* hose */

    ctx.strokeStyle =
        "#1e2022";

    ctx.lineWidth =
        2;

    ctx.beginPath();

    ctx.moveTo(
        x + 26,
        y + 5
    );

    ctx.lineTo(
        x + 34,
        y + 12
    );

    ctx.lineTo(
        x + 31,
        y + 20
    );

    ctx.stroke();

}


/* =========================================
   PRICE BOARD
========================================= */

function drawPriceBoard(){

    rect(
        245,
        102,
        50,
        60,
        "rgba(0,0,0,.3)"
    );


    rect(
        241,
        98,
        50,
        60,
        "#202326"
    );


    rect(
        247,
        105,
        38,
        10,
        "#d94d42"
    );


    rect(
        251,
        108,
        30,
        3,
        "#fff"
    );


    rect(
        249,
        122,
        34,
        6,
        "#e4b12d"
    );


    rect(
        249,
        133,
        34,
        5,
        "#ddd"
    );


    rect(
        249,
        143,
        34,
        5,
        "#ddd"
    );

}


/* =========================================
   TREES
========================================= */

const trees = [

    [15, 105, 30],
    [323, 100, 32],

    [18, 305, 25],
    [327, 310, 27],

    [8, 400, 30],
    [328, 405, 30]

];


function drawTree(
    x,
    y,
    size
){

    /* shadow */

    rect(
        x - 5,
        y + size,
        size + 10,
        4,
        "rgba(0,0,0,.3)"
    );


    /* trunk */

    rect(
        x + size / 2 - 2,
        y + size - 3,
        5,
        14,
        "#654a37"
    );


    /* dark foliage */

    rect(
        x,
        y + 5,
        size,
        size,
        "#28543a"
    );


    /* light foliage */

    rect(
        x + 4,
        y,
        size - 8,
        size - 5,
        "#3d7b49"
    );


    /* highlights */

    pixel(
        x + 7,
        y + 4,
        "#5c9954"
    );


    pixel(
        x + 15,
        y + 8,
        "#55934e"
    );

}


function drawTrees(){

    trees.forEach(
        t => {

            drawTree(
                t[0],
                t[1],
                t[2]
            );

        }
    );

}


/* =========================================
   DARKEN CAR
========================================= */

function darken(hex){

    const c =
        parseInt(
            hex.substring(1),
            16
        );


    const r =
        Math.max(
            0,
            ((c >> 16) & 255) - 35
        );


    const g =
        Math.max(
            0,
            ((c >> 8) & 255) - 35
        );


    const b =
        Math.max(
            0,
            (c & 255) - 35
        );


    return `rgb(${r},${g},${b})`;

}


/* =========================================
   SPBU CAR
========================================= */

function drawCar(car){

    const x =
        car.x;

    const y =
        car.y;


    /* shadow */

    rect(
        x + 3,
        y + 14,
        32,
        9,
        "rgba(0,0,0,.35)"
    );


    /* body */

    rect(
        x,
        y,
        36,
        17,
        car.color
    );


    /* bumper */

    rect(
        x,
        y + 12,
        36,
        5,
        darken(car.color)
    );


    /* roof */

    rect(
        x + 7,
        y - 5,
        21,
        10,
        car.color
    );


    /* windows */

    rect(
        x + 10,
        y - 3,
        7,
        6,
        "#263b43"
    );


    rect(
        x + 19,
        y - 3,
        7,
        6,
        "#263b43"
    );


    /* reflection */

    rect(
        x + 11,
        y - 2,
        4,
        1,
        "#78a0a8"
    );


    /* wheels */

    rect(
        x + 4,
        y + 14,
        7,
        5,
        "#151719"
    );


    rect(
        x + 26,
        y + 14,
        7,
        5,
        "#151719"
    );


    /* headlight */

    rect(
        x + 1,
        y + 5,
        3,
        3,
        "#ffe69a"
    );

}


/* =========================================
   SPAWN SPBU CAR
========================================= */

function spawnCar(){

    const index =
        Math.floor(
            Math.random() *
            pumpPositions.length
        );


    const p =
        pumpPositions[index];


    if(
        pumpSlots[index]
    ){

        return;

    }


    const car = {

        x:
            p.x - 3,

        y:
            315,

        targetX:
            p.x - 3,

        targetY:
            p.y + 27,

        color:
            vehicleColors[
                Math.floor(
                    Math.random() *
                    vehicleColors.length
                )
            ],

        type:
            vehicleTypes[
                Math.floor(
                    Math.random() *
                    vehicleTypes.length
                )
            ],

        speed:
            0.45 +
            Math.random() * .3,

        state:
            "approach",

        pump:
            index,

        fuel:
            5 +
            Math.floor(
                Math.random() * 16
            ),

        progress:
            0

    };


    pumpSlots[index] =
        car;


    vehicles.push(
        car
    );

}


/* =========================================
   UPDATE SPBU CARS
========================================= */

function updateVehicles(dt){

    for(
        let i = vehicles.length - 1;
        i >= 0;
        i--
    ){

        const car =
            vehicles[i];


        if(
            car.state === "approach"
        ){

            car.y +=
                car.speed *
                35 *
                dt;


            if(
                car.y >=
                car.targetY
            ){

                car.y =
                    car.targetY;

                car.state =
                    "fueling";

                car.progress =
                    0;

            }

        }


        else if(
            car.state === "fueling"
        ){

            car.progress +=
                dt;


            if(
                car.progress > 2.5
            ){

                sellFuel(
                    car
                );

                car.state =
                    "leave";

            }

        }


        else if(
            car.state === "leave"
        ){

            car.y -=
                car.speed *
                45 *
                dt;


            if(
                car.y < 315
            ){

                pumpSlots[
                    car.pump
                ] = null;


                vehicles.splice(
                    i,
                    1
                );

            }

        }

    }


    /* spawn */

    if(
        Math.random() <
        dt * .40
    ){

        spawnCar();

    }

}


/* =========================================
   TRAFFIC SPAWN
========================================= */

function spawnTraffic(){

    const direction =
        Math.random() > .5
        ? 1
        : -1;


    trafficCars.push({

        x:
            direction === 1
            ? -50
            : W + 50,

        y:
            Math.random() > .5
            ? 505
            : 575,

        direction,

        speed:
            25 +
            Math.random() * 25,

        color:
            trafficColors[
                Math.floor(
                    Math.random() *
                    trafficColors.length
                )
            ]

    });

}


/* =========================================
   UPDATE TRAFFIC
========================================= */

function updateTraffic(dt){

    trafficCars.forEach(
        car => {

            car.x +=
                car.speed *
                car.direction *
                dt;

        }
    );


    for(
        let i = trafficCars.length - 1;
        i >= 0;
        i--
    ){

        const car =
            trafficCars[i];


        if(
            car.x < -70 ||
            car.x > W + 70
        ){

            trafficCars.splice(
                i,
                1
            );

        }

    }


    if(
        Math.random() <
        dt * .35
    ){

        spawnTraffic();

    }

}


/* =========================================
   TRAFFIC CAR DRAW
========================================= */

function drawTrafficCar(car){

    const x =
        car.x;

    const y =
        car.y;


    /* shadow */

    rect(
        x,
        y + 13,
        38,
        8,
        "rgba(0,0,0,.35)"
    );


    /* body */

    rect(
        x,
        y,
        38,
        15,
        car.color
    );


    /* roof */

    rect(
        x + 8,
        y - 5,
        22,
        8,
        car.color
    );


    /* windows */

    rect(
        x + 11,
        y - 3,
        7,
        5,
        "#263b43"
    );


    rect(
        x + 20,
        y - 3,
        8,
        5,
        "#263b43"
    );


    /* wheels */

    rect(
        x + 5,
        y + 12,
        7,
        5,
        "#111315"
    );


    rect(
        x + 27,
        y + 12,
        7,
        5,
        "#111315"
    );


    /* lights */

    rect(
        car.direction === 1
        ? x + 34
        : x,

        y + 5,

        3,
        3,

        "#ffe69a"
    );

}


/* =========================================
   DRAW TRAFFIC
========================================= */

function drawTraffic(){

    trafficCars.forEach(
        drawTrafficCar
    );

}


/* =========================================
   SELL FUEL
========================================= */

function sellFuel(car){

    const liters =
        Math.min(
            car.fuel,
            pertaliteStock
        );


    if(
        liters <= 0
    ){

        return;

    }


    const revenue =
        liters *
        pertalitePrice;


    const cost =
        liters *
        10000;


    const profit =
        revenue -
        cost;


    pertaliteStock -=
        liters;


    money +=
        revenue;


    revenueToday +=
        revenue;


    costToday +=
        cost;


    profitToday +=
        profit;


    customers++;


    totalCustomers++;


    totalSales +=
        liters;


    addTransaction(
        liters,
        revenue
    );


    showNotification(
        "+" +
        formatMoney(
            revenue
        )
    );


    updateUI();

}


/* =========================================
   TRANSACTION
========================================= */

function addTransaction(
    liters,
    amount
){

    transactionList.unshift({

        liters,
        amount

    });


    if(
        transactionList.length > 4
    ){

        transactionList.pop();

    }


    const box =
        document.getElementById(
            "transactions"
        );


    box.innerHTML =
        transactionList
            .map(
                t => {

                    return `
                    <p>
                        ⛽ ${t.liters}L

                        <b
                            style="
                            float:right;
                            color:#63c97c
                            "
                        >
                            +${formatMoney(t.amount)}
                        </b>

                    </p>
                    `;

                }
            )
            .join("");

}


/* =========================================
   MONEY
========================================= */

function formatMoney(n){

    return "Rp " +
        Math.floor(n)
            .toLocaleString(
                "id-ID"
            );

}


/* =========================================
   UPDATE UI
========================================= */

function updateUI(){

    document.getElementById(
        "money"
    ).innerText =
        formatMoney(
            money
        );


    document.getElementById(
        "profit"
    ).innerText =
        "+" +
        formatMoney(
            profitToday
        );


    document.getElementById(
        "customers"
    ).innerText =
        customers;


    document.getElementById(
        "fuelStock"
    ).innerText =
        pertaliteStock
            .toLocaleString(
                "id-ID"
            ) +
        " L";


    document.getElementById(
        "sellPrice"
    ).innerText =
        formatMoney(
            pertalitePrice
        );


    document.getElementById(
        "revenue"
    ).innerText =
        formatMoney(
            revenueToday
        );


    document.getElementById(
        "cost"
    ).innerText =
        formatMoney(
            costToday
        );


    document.getElementById(
        "netProfit"
    ).innerText =
        formatMoney(
            profitToday
        );


    document.getElementById(
        "totalCustomers"
    ).innerText =
        totalCustomers;


    document.getElementById(
        "totalSales"
    ).innerText =
        totalSales +
        " L";


    document.getElementById(
        "stationLevel"
    ).innerText =
        level;


    document.getElementById(
        "level"
    ).innerText =
        level;


    const percentage =
        Math.min(
            100,
            (pertaliteStock / 2500) * 100
        );


    document.getElementById(
        "fuelBar"
    ).style.width =
        percentage +
        "%";

}


/* =========================================
   TIME
========================================= */

function updateTime(dt){

    gameTime +=
        dt * .07;


    if(
        gameTime >= 24
    ){

        gameTime =
            0;

        day++;


        document.getElementById(
            "day"
        ).innerText =
            "HARI " +
            day;

    }


    const hours =
        Math.floor(
            gameTime
        );


    const minutes =
        Math.floor(
            (gameTime - hours) *
            60
        );


    document.getElementById(
        "clock"
    ).innerText =

        String(hours)
            .padStart(2,"0")

        +

        ":"

        +

        String(minutes)
            .padStart(2,"0");

}


/* =========================================
   LIGHTING
========================================= */

function drawLighting(){

    let alpha =
        0;


    if(
        gameTime >= 18 ||
        gameTime < 6
    ){

        alpha =
            gameTime >= 18

            ?

            Math.min(
                .48,
                (gameTime - 18) * .12
            )

            :

            .42;

    }


    if(
        alpha > 0
    ){

        ctx.fillStyle =
            `rgba(10,18,42,${alpha})`;


        ctx.fillRect(
            0,
            0,
            W,
            H
        );

    }

}


/* =========================================
   DRAW VEHICLES
========================================= */

function drawVehicles(){

    vehicles.forEach(
        drawCar
    );

}


/* =========================================
   MAIN DRAW
========================================= */

function draw(){

    drawGrass();

    drawStation();

    drawTrees();

    drawRoad();

    drawTraffic();

    drawVehicles();

    drawLighting();

}


/* =========================================
   GAME LOOP
========================================= */

function loop(now){

    const dt =
        Math.min(
            .05,
            (now - lastTime) / 1000
        );


    lastTime =
        now;


    updateTime(
        dt
    );


    updateVehicles(
        dt
    );


    updateTraffic(
        dt
    );


    draw();


    requestAnimationFrame(
        loop
    );

}


/* =========================================
   PRICE CONTROL
========================================= */

document
    .getElementById("minus")
    .addEventListener(
        "click",
        () => {

            if(
                pertalitePrice > 10000
            ){

                pertalitePrice -=
                    100;

                updateUI();

            }

        }
    );


document
    .getElementById("plus")
    .addEventListener(
        "click",
        () => {

            if(
                pertalitePrice < 15000
            ){

                pertalitePrice +=
                    100;

                updateUI();

            }

        }
    );


/* =========================================
   BUY STOCK
========================================= */

document
    .getElementById("buyStock")
    .addEventListener(
        "click",
        () => {

            const amount =
                500;


            const cost =
                amount * 10000;


            if(
                money < cost
            ){

                showNotification(
                    "Saldo tidak cukup"
                );

                return;

            }


            money -=
                cost;


            pertaliteStock +=
                amount;


            showNotification(
                "+500 L stok BBM"
            );


            updateUI();

        }
    );


/* =========================================
   UPGRADE PUMP
========================================= */

document
    .getElementById(
        "upgradePump"
    )
    .addEventListener(
        "click",
        () => {

            const cost =
                2500000;


            if(
                money < cost
            ){

                showNotification(
                    "Saldo tidak cukup"
                );

                return;

            }


            money -=
                cost;


            level++;


            showNotification(
                "Pompa berhasil di-upgrade!"
            );


            updateUI();

        }
    );


/* =========================================
   SHOP
========================================= */

document
    .getElementById(
        "upgradeShop"
    )
    .addEventListener(
        "click",
        () => {

            const cost =
                5000000;


            if(
                money < cost
            ){

                showNotification(
                    "Saldo tidak cukup"
                );

                return;

            }


            money -=
                cost;


            showNotification(
                "Minimarket berhasil dibangun!"
            );


            updateUI();

        }
    );


/* =========================================
   NOTIFICATION
========================================= */

let notificationTimer;


function showNotification(
    text
){

    const box =
        document.getElementById(
            "notification"
        );


    box.querySelector(
        "strong"
    ).innerText =
        "TRANSAKSI";


    box.querySelector(
        "small"
    ).innerText =
        text;


    box.classList.add(
        "show"
    );


    clearTimeout(
        notificationTimer
    );


    notificationTimer =
        setTimeout(
            () => {

                box.classList.remove(
                    "show"
                );

            },
            1800
        );

}


/* =========================================
   MENU
========================================= */

document
    .querySelectorAll(".menuBtn")
    .forEach(
        btn => {

            btn.addEventListener(
                "click",
                () => {

                    document
                        .querySelectorAll(
                            ".menuBtn"
                        )
                        .forEach(
                            b => {

                                b.classList.remove(
                                    "active"
                                );

                            }
                        );


                    btn.classList.add(
                        "active"
                    );


                    document
                        .querySelectorAll(
                            ".page"
                        )
                        .forEach(
                            p => {

                                p.classList.add(
                                    "hidden"
                                );

                            }
                        );


                    document
                        .getElementById(
                            btn.dataset.page +
                            "Page"
                        )
                        .classList.remove(
                            "hidden"
                        );

                }
            );

        }
    );


/* =========================================
   START
========================================= */

updateUI();


/* SPBU cars */

for(
    let i = 0;
    i < 2;
    i++
){

    setTimeout(
        () => {

            spawnCar();

        },
        i * 1200
    );

}


/* road traffic */

for(
    let i = 0;
    i < 4;
    i++
){

    setTimeout(
        () => {

            spawnTraffic();

        },
        i * 850
    );

}


requestAnimationFrame(
    loop
);

    background:
        #4e7045;
}


canvas {

    position:
        absolute;

    top: 0;
    left: 0;

    width: 100%;
    height: 100%;

    image-rendering:
        pixelated;

    z-index:
        1;
}


/* =========================================
   TOP BAR
========================================= */

.topbar {

    position:
        absolute;

    top: 8px;
    left: 8px;
    right: 8px;

    height:
        48px;

    display:
        flex;

    justify-content:
        space-between;

    align-items:
        center;

    z-index:
        8;

    pointer-events:
        none;
}


.brand {

    display:
        flex;

    align-items:
        center;

    background:
        rgba(13,17,19,.88);

    border:
        2px solid #50575a;

    padding:
        5px 8px;

    box-shadow:
        3px 3px 0 rgba(0,0,0,.45);
}


.brandIcon {

    width:
        31px;

    height:
        31px;

    display:
        grid;

    place-items:
        center;

    background:
        #e2b52d;

    margin-right:
        7px;

    font-size:
        16px;
}


.brand strong {

    display:
        block;

    color:
        #fff;

    font-size:
        11px;
}


.brand small {

    color:
        #939a9a;

    font-size:
        6px;
}


.time {

    text-align:
        right;

    background:
        rgba(13,17,19,.88);

    border:
        2px solid #50575a;

    padding:
        5px 8px;

    box-shadow:
        3px 3px 0 rgba(0,0,0,.45);
}


.time span {

    color:
        #f3c34b;

    margin-right:
        3px;
}


.time b {

    color:
        white;

    font-size:
        10px;
}


.time small {

    display:
        block;

    color:
        #858c8e;

    font-size:
        6px;
}


/* =========================================
   MONEY
========================================= */

.moneyPanel {

    position:
        absolute;

    top:
        64px;

    left:
        8px;

    right:
        8px;

    display:
        flex;

    gap:
        6px;

    z-index:
        8;

    pointer-events:
        none;
}


.moneyPanel > div {

    flex:
        1;

    background:
        rgba(13,17,19,.82);

    border:
        1px solid #4d5456;

    padding:
        6px 8px;

    box-shadow:
        2px 2px 0 rgba(0,0,0,.35);
}


.moneyPanel small {

    display:
        block;

    color:
        #8b9293;

    font-size:
        6px;

    margin-bottom:
        2px;
}


.moneyPanel strong {

    color:
        white;

    font-size:
        10px;
}


.profit strong {

    color:
        #61c77d;
}


/* =========================================
   STATUS
========================================= */

.statusPanel {

    position:
        absolute;

    top:
        111px;

    left:
        8px;

    right:
        8px;

    display:
        flex;

    gap:
        4px;

    z-index:
        8;

    pointer-events:
        none;
}


.statusPanel > div {

    flex:
        1;

    background:
        rgba(13,17,19,.72);

    border:
        1px solid #4a5052;

    padding:
        4px 6px;
}


.statusPanel small {

    color:
        #8a9293;

    font-size:
        5px;
}


.statusPanel b {

    color:
        #eee;

    font-size:
        8px;

    margin-left:
        3px;
}


.dot {

    display:
        inline-block;

    width:
        5px;

    height:
        5px;

    border-radius:
        50%;

    margin-right:
        3px;
}


.green {

    background:
        #53c86e;

    box-shadow:
        0 0 6px #53c86e;
}


/* =========================================
   BOTTOM PANEL
========================================= */

#panel {

    position:
        absolute;

    left:
        7px;

    right:
        7px;

    bottom:
        68px;

    height:
        176px;

    z-index:
        10;

    pointer-events:
        none;
}


#panel::before {

    content:
        "";

    position:
        absolute;

    top:
        -6px;

    left:
        50%;

    transform:
        translateX(-50%);

    width:
        42px;

    height:
        4px;

    background:
        #777d7f;

    z-index:
        20;
}


.page {

    width:
        100%;

    height:
        100%;

    background:
        rgba(15,19,21,.95);

    border:
        2px solid #4d5557;

    box-shadow:
        4px 4px 0 rgba(0,0,0,.55);

    padding:
        9px;

    overflow-y:
        auto;

    pointer-events:
        auto;
}


.hidden {
    display:
        none;
}


.page::-webkit-scrollbar {
    width:
        4px;
}


.page::-webkit-scrollbar-track {

    background:
        #15191b;
}


.page::-webkit-scrollbar-thumb {

    background:
        #555c5e;
}


/* =========================================
   PAGE TITLE
========================================= */

.pageTitle {

    display:
        flex;

    justify-content:
        space-between;

    align-items:
        center;

    margin-bottom:
        7px;

    border-bottom:
        1px solid #34393c;

    padding-bottom:
        5px;
}


.pageTitle small {

    color:
        #727a7b;

    font-size:
        5px;
}


.pageTitle h2 {

    color:
        #eee;

    font-size:
        11px;

    margin-top:
        2px;
}


.pageTitle > span {

    font-size:
        18px;
}


/* =========================================
   FUEL
========================================= */

.fuelCard {

    background:
        #22272a;

    border:
        1px solid #383e40;

    padding:
        7px;

    margin-bottom:
        5px;
}


.fuelTop {

    display:
        flex;

    justify-content:
        space-between;

    align-items:
        center;
}


.fuelName {

    display:
        flex;

    align-items:
        center;

    gap:
        6px;
}


.fuelBadge {

    width:
        8px;

    height:
        21px;

    display:
        block;
}


.fuelBadge.red {
    background:
        #db5044;
}


.fuelBadge.blue {
    background:
        #4b87b8;
}


.fuelName b {

    display:
        block;

    color:
        white;

    font-size:
        8px;
}


.fuelName small {

    color:
        #737b7d;

    font-size:
        5px;
}


.fuelTop > strong {

    color:
        #eee;

    font-size:
        8px;
}


.bar {

    width:
        100%;

    height:
        5px;

    background:
        #141719;

    margin:
        5px 0;
}


#fuelBar {

    height:
        100%;

    width:
        74%;

    background:
        #d94e42;
}


.blueBar {

    height:
        100%;

    background:
        #4b87b8;
}


.priceRow {

    display:
        flex;

    justify-content:
        space-between;

    color:
        #777;

    font-size:
        6px;
}


.priceRow small {

    display:
        block;

    color:
        #666d6f;

    font-size:
        5px;

    margin-bottom:
        2px;
}


.priceRow b,
.priceRow strong {

    color:
        #ddd;

    font-size:
        7px;
}


.sellPrice {

    text-align:
        right;
}


.priceControl {

    display:
        flex;

    align-items:
        center;

    gap:
        3px;
}


.priceControl button {

    width:
        19px;

    height:
        18px;

    border:
        1px solid #555;

    background:
        #30363a;

    color:
        white;

    font-size:
        12px;
}


.priceControl strong {

    min-width:
        62px;

    text-align:
        center;

    color:
        #f2bf3c;
}


.mainButton {

    width:
        100%;

    padding:
        8px;

    background:
        #d9ad2c;

    color:
        #151515;

    border:
        2px solid #806718;

    font-size:
        7px;

    font-weight:
        bold;
}


/* =========================================
   FINANCE
========================================= */

.financeGrid {

    display:
        grid;

    grid-template-columns:
        1fr 1fr;

    gap:
        5px;
}


.statCard {

    background:
        #22272a;

    border:
        1px solid #383e40;

    padding:
        7px;
}


.statCard.wide {

    grid-column:
        span 2;
}


.statCard small {

    display:
        block;

    color:
        #737b7d;

    font-size:
        5px;

    margin-bottom:
        4px;
}


.statCard strong {

    color:
        white;

    font-size:
        9px;
}


.greenText {

    color:
        #61c77d !important;
}


.transaction {

    margin-top:
        7px;

    color:
        #777;

    font-size:
        6px;
}


.transaction > small {

    color:
        #777;

    font-size:
        5px;
}


#transactions {

    margin-top:
        4px;
}


.transaction p {

    padding:
        6px;

    background:
        #22272a;

    border:
        1px solid #353a3d;

    color:
        #92999a;
}


/* =========================================
   UPGRADE
========================================= */

.upgradeCard {

    display:
        flex;

    align-items:
        center;

    gap:
        7px;

    padding:
        7px;

    margin-bottom:
        5px;

    background:
        #22272a;

    border:
        1px solid #393e40;
}


.upgradeIcon {

    width:
        32px;

    height:
        32px;

    display:
        grid;

    place-items:
        center;

    background:
        #30363a;

    font-size:
        16px;
}


.upgradeInfo {

    flex:
        1;
}


.upgradeInfo b {

    display:
        block;

    color:
        white;

    font-size:
        8px;
}


.upgradeInfo small {

    display:
        block;

    color:
        #747c7d;

    font-size:
        5px;

    margin:
        2px 0;
}


.upgradeInfo strong {

    color:
        #e5b634;

    font-size:
        7px;
}


.upgradeButton {

    background:
        #d8ad2d;

    color:
        #171717;

    border:
        2px solid #806618;

    padding:
        6px;

    font-size:
        5px;

    font-weight:
        bold;
}


/* =========================================
   STATS
========================================= */

.bigStats {

    display:
        grid;

    gap:
        5px;
}


.bigStats > div {

    display:
        flex;

    justify-content:
        space-between;

    align-items:
        center;

    padding:
        9px;

    background:
        #22272a;

    border:
        1px solid #393e40;
}


.bigStats small {

    color:
        #777f80;

    font-size:
        6px;
}


.bigStats strong {

    color:
        white;

    font-size:
        10px;
}


/* =========================================
   BOTTOM MENU
========================================= */

.menu {

    position:
        absolute;

    bottom:
        0;

    left:
        0;

    right:
        0;

    height:
        64px;

    display:
        grid;

    grid-template-columns:
        repeat(4,1fr);

    background:
        #171a1d;

    border-top:
        3px solid #3d4245;

    z-index:
        20;
}


.menuBtn {

    border:
        none;

    border-right:
        1px solid #303438;

    background:
        #171a1d;

    color:
        #777e80;

    font-size:
        7px;

    display:
        flex;

    flex-direction:
        column;

    justify-content:
        center;

    align-items:
        center;

    gap:
        3px;
}


.menuBtn span {

    font-size:
        16px;

    filter:
        grayscale(.7);
}


.menuBtn.active {

    background:
        #24292c;

    color:
        #f1bd3c;
}


.menuBtn.active span {

    filter:
        grayscale(0);
}


/* =========================================
   NOTIFICATION
========================================= */

#notification {

    position:
        absolute;

    top:
        170px;

    left:
        50%;

    transform:
        translateX(-50%) translateY(-15px);

    opacity:
        0;

    background:
        #202528;

    border:
        2px solid #4b5557;

    box-shadow:
        4px 4px 0 rgba(0,0,0,.5);

    padding:
        7px 12px;

    z-index:
        50;

    text-align:
        center;

    transition:
        .25s ease;

    pointer-events:
        none;
}


#notification.show {

    opacity:
        1;

    transform:
        translateX(-50%) translateY(0);
}


#notification strong {

    display:
        block;

    color:
        #62c77b;

    font-size:
        7px;
}


#notification small {

    color:
        #aaa;

    font-size:
        6px;
}


/* =========================================
   DESKTOP
========================================= */

@media (min-width: 500px) {

    #game {

        width:
            430px;

        margin:
            auto;

        box-shadow:
            0 0 50px #000;
    }

}
        </div>

    </header>


    <!-- =========================
         MONEY HUD
    ========================== -->

    <section class="moneyPanel">

        <div>

            <small>
                SALDO
            </small>

            <strong id="money">
                Rp 8.500.000
            </strong>

        </div>


        <div class="profit">

            <small>
                PROFIT HARI INI
            </small>

            <strong id="profit">
                +Rp 0
            </strong>

        </div>

    </section>


    <!-- =========================
         STATUS HUD
    ========================== -->

    <section class="statusPanel">

        <div>

            <span class="dot green"></span>

            <small>
                SPBU
            </small>

            <b>
                BUKA
            </b>

        </div>


        <div>

            <small>
                PELANGGAN
            </small>

            <b id="customers">
                0
            </b>

        </div>


        <div>

            <small>
                LEVEL
            </small>

            <b id="level">
                1
            </b>

        </div>

    </section>


    <!-- =========================
         GAME CONTROL PANEL
    ========================== -->

    <section id="panel">


        <!-- =====================
             FUEL PAGE
        ====================== -->

        <div
            class="page"
            id="fuelPage"
        >

            <div class="pageTitle">

                <div>

                    <small>
                        MANAJEMEN
                    </small>

                    <h2>
                        Stok & Harga BBM
                    </h2>

                </div>

                <span>
                    ⛽
                </span>

            </div>


            <div class="fuelCard">

                <div class="fuelTop">

                    <div class="fuelName">

                        <span class="fuelBadge red"></span>

                        <div>

                            <b>
                                Pertalite
                            </b>

                            <small>
                                RON 90
                            </small>

                        </div>

                    </div>

                    <strong id="fuelStock">
                        1.840 L
                    </strong>

                </div>


                <div class="bar">

                    <div
                        id="fuelBar"
                    ></div>

                </div>


                <div class="priceRow">

                    <div>

                        <small>
                            MODAL
                        </small>

                        <b>
                            Rp 10.000/L
                        </b>

                    </div>


                    <div class="sellPrice">

                        <small>
                            HARGA JUAL
                        </small>

                        <div class="priceControl">

                            <button id="minus">
                                −
                            </button>

                            <strong id="sellPrice">
                                Rp 10.500
                            </strong>

                            <button id="plus">
                                +
                            </button>

                        </div>

                    </div>

                </div>

            </div>


            <div class="fuelCard">

                <div class="fuelTop">

                    <div class="fuelName">

                        <span class="fuelBadge blue"></span>

                        <div>

                            <b>
                                Pertamax
                            </b>

                            <small>
                                RON 92
                            </small>

                        </div>

                    </div>

                    <strong>
                        960 L
                    </strong>

                </div>


                <div class="bar">

                    <div
                        class="blueBar"
                        style="width:52%"
                    ></div>

                </div>


                <div class="priceRow">

                    <div>

                        <small>
                            MODAL
                        </small>

                        <b>
                            Rp 12.000/L
                        </b>

                    </div>


                    <div class="sellPrice">

                        <small>
                            HARGA JUAL
                        </small>

                        <strong>
                            Rp 12.500/L
                        </strong>

                    </div>

                </div>

            </div>


            <button
                id="buyStock"
                class="mainButton"
            >
                + BELI STOK BBM
            </button>

        </div>


        <!-- =====================
             FINANCE
        ====================== -->

        <div
            class="page hidden"
            id="financePage"
        >

            <div class="pageTitle">

                <div>

                    <small>
                        LAPORAN
                    </small>

                    <h2>
                        Keuangan
                    </h2>

                </div>

                <span>
                    💰
                </span>

            </div>


            <div class="financeGrid">

                <div class="statCard">

                    <small>
                        OMZET HARI INI
                    </small>

                    <strong id="revenue">
                        Rp 0
                    </strong>

                </div>


                <div class="statCard">

                    <small>
                        MODAL TERPAKAI
                    </small>

                    <strong id="cost">
                        Rp 0
                    </strong>

                </div>


                <div class="statCard wide">

                    <small>
                        KEUNTUNGAN BERSIH
                    </small>

                    <strong
                        class="greenText"
                        id="netProfit"
                    >
                        Rp 0
                    </strong>

                </div>

            </div>


            <div class="transaction">

                <small>
                    TRANSAKSI TERBARU
                </small>

                <div id="transactions">

                    <p>
                        Belum ada transaksi.
                    </p>

                </div>

            </div>

        </div>


        <!-- =====================
             UPGRADE
        ====================== -->

        <div
            class="page hidden"
            id="upgradePage"
        >

            <div class="pageTitle">

                <div>

                    <small>
                        PENGEMBANGAN
                    </small>

                    <h2>
                        Upgrade SPBU
                    </h2>

                </div>

                <span>
                    🏗
                </span>

            </div>


            <div class="upgradeCard">

                <div class="upgradeIcon">
                    ⛽
                </div>

                <div class="upgradeInfo">

                    <b>
                        Tambah Pompa
                    </b>

                    <small>
                        Kapasitas pelanggan meningkat.
                    </small>

                    <strong>
                        Rp 2.500.000
                    </strong>

                </div>

                <button
                    class="upgradeButton"
                    id="upgradePump"
                >
                    UPGRADE
                </button>

            </div>


            <div class="upgradeCard">

                <div class="upgradeIcon">
                    🏪
                </div>

                <div class="upgradeInfo">

                    <b>
                        Minimarket
                    </b>

                    <small>
                        Tambahkan sumber pendapatan baru.
                    </small>

                    <strong>
                        Rp 5.000.000
                    </strong>

                </div>

                <button
                    class="upgradeButton"
                    id="upgradeShop"
                >
                    BELI
                </button>

            </div>

        </div>


        <!-- =====================
             STATS
        ====================== -->

        <div
            class="page hidden"
            id="statsPage"
        >

            <div class="pageTitle">

                <div>

                    <small>
                        PERFORMA
                    </small>

                    <h2>
                        Statistik SPBU
                    </h2>

                </div>

                <span>
                    📊
                </span>

            </div>


            <div class="bigStats">

                <div>

                    <small>
                        TOTAL PELANGGAN
                    </small>

                    <strong id="totalCustomers">
                        0
                    </strong>

                </div>


                <div>

                    <small>
                        TOTAL PENJUALAN
                    </small>

                    <strong id="totalSales">
                        0 L
                    </strong>

                </div>


                <div>

                    <small>
                        LEVEL SPBU
                    </small>

                    <strong id="stationLevel">
                        1
                    </strong>

                </div>

            </div>

        </div>

    </section>


    <!-- =========================
         BOTTOM MENU
    ========================== -->

    <nav class="menu">

        <button
            class="menuBtn active"
            data-page="fuel"
        >

            <span>
                ⛽
            </span>

            BBM

        </button>


        <button
            class="menuBtn"
            data-page="finance"
        >

            <span>
                💰
            </span>

            UANG

        </button>


        <button
            class="menuBtn"
            data-page="upgrade"
        >

            <span>
                🏗
            </span>

            UPGRADE

        </button>


        <button
            class="menuBtn"
            data-page="stats"
        >

            <span>
                📊
            </span>

            STATS

        </button>

    </nav>


    <!-- =========================
         NOTIFICATION
    ========================== -->

    <div id="notification">

        <strong>
            TRANSAKSI
        </strong>

        <small>
            +Rp 125.000
        </small>

    </div>

</div>


<script src="game.js"></script>

</body>
</html>
                HARI 1
            </small>
        </div>
    </header>
    <!-- =========================
         MONEY HUD
    ========================== -->
    <section class="moneyPanel">
        <div>
            <small>
                SALDO
            </small>
            <strong id="money">
                Rp 8.500.000
            </strong>
        </div>


        <div class="profit">

            <small>
                PROFIT HARI INI
            </small>

            <strong id="profit">
                +Rp 0
            </strong>

        </div>

    </section>


    <!-- =========================
         STATUS HUD
    ========================== -->

    <section class="statusPanel">

        <div>

            <span class="dot green"></span>

            <small>
                SPBU
            </small>

            <b>
                BUKA
            </b>

        </div>


        <div>

            <small>
                PELANGGAN
            </small>

            <b id="customers">
                0
            </b>

        </div>


        <div>

            <small>
                LEVEL
            </small>

            <b id="level">
                1
            </b>

        </div>

    </section>


    <!-- =========================
         GAME CONTROL PANEL
    ========================== -->

    <section id="panel">


        <!-- =====================
             FUEL PAGE
        ====================== -->

        <div
            class="page"
            id="fuelPage"
        >

            <div class="pageTitle">

                <div>

                    <small>
                        MANAJEMEN
                    </small>

                    <h2>
                        Stok & Harga BBM
                    </h2>

                </div>

                <span>
                    ⛽
                </span>

            </div>


            <div class="fuelCard">

                <div class="fuelTop">

                    <div class="fuelName">

                        <span class="fuelBadge red"></span>

                        <div>

                            <b>
                                Pertalite
                            </b>

                            <small>
                                RON 90
                            </small>

                        </div>

                    </div>

                    <strong id="fuelStock">
                        1.840 L
                    </strong>

                </div>


                <div class="bar">

                    <div
                        id="fuelBar"
                    ></div>

                </div>


                <div class="priceRow">

                    <div>

                        <small>
                            MODAL
                        </small>

                        <b>
                            Rp 10.000/L
                        </b>

                    </div>


                    <div class="sellPrice">

                        <small>
                            HARGA JUAL
                        </small>

                        <div class="priceControl">

                            <button id="minus">
                                −
                            </button>

                            <strong id="sellPrice">
                                Rp 10.500
                            </strong>

                            <button id="plus">
                                +
                            </button>

                        </div>

                    </div>

                </div>

            </div>


            <div class="fuelCard">

                <div class="fuelTop">

                    <div class="fuelName">

                        <span class="fuelBadge blue"></span>

                        <div>

                            <b>
                                Pertamax
                            </b>

                            <small>
                                RON 92
                            </small>

                  