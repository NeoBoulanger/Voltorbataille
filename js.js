let tile = [
    [0,0,0,0,0],
    [0,0,0,0,0],
    [0,0,0,0,0],
    [0,0,0,0,0],
    [0,0,0,0,0]
];

let score = 0;
let scoreMax = 0;
let perdu = false;

function generationTile () {
    const r = Math.random();
    if (r < 0.30) return 0;
    if (r < 0.70) return 1;
    if (r < 0.85) return 2;
    return 3;
}

// ====================== CALCUL SCORE MAX ======================
function calculateMaxScore() {
    scoreMax = 0;                    // ← Important : reset
    let product = 1;
    let hasNumber = false;

    for(let i = 0; i < 5; i++) {
        for(let j = 0; j < 5; j++) {
            let val = tile[i][j];
            if(val !== 0) {
                product *= val;
                hasNumber = true;
            }
        }
    }
    scoreMax = hasNumber ? product : 0;
}

// ====================== DESSIN ======================
function drawTile (){
    perdu = false;
    score = 0;

    let plateau = document.querySelector("#tile-set");
    plateau.innerHTML = "";

    // === Génération de la nouvelle grille ===
    for(let i = 0; i < 5; i++) {
        let somme = 0;
        let voltorbe = 0;

        for (let j = 0; j < 5; j++) {
            let nombre = generationTile();
            tile[i][j] = nombre;

            const div = document.createElement("div");
            div.className = `tile-item ${i}${j}`;

            const p = document.createElement("p");
            p.textContent = nombre;
            p.classList.add("hidden");

            div.appendChild(p);
            plateau.appendChild(div);

            if(nombre === 0) voltorbe++;
            else somme += nombre;
        }

        // Info ligne
        const divInfo = document.createElement("div");
        divInfo.className = `tile-item info ${i}6`;
        const pInfo = document.createElement("p");
        pInfo.textContent = somme + ' || ' + voltorbe;
        divInfo.appendChild(pInfo);
        plateau.appendChild(divInfo);
    }

    // Infos colonnes
    for(let i = 0; i < 5; i++) {
        let somme = 0;
        let voltorbe = 0;
        for(let j = 0; j < 5; j++) {
            if(tile[j][i] !== 0){
                somme += tile[j][i];
            } else {
                voltorbe++;
            }
        }
        const div = document.createElement("div");
        div.className = `tile-item info 6${i}`;
        const p = document.createElement("p");
        p.textContent = somme + ' || ' + voltorbe;
        div.appendChild(p);
        plateau.appendChild(div);
    }

    // === Calcul du score max APRÈS génération ===
    calculateMaxScore();
    majScore();
}

// ====================== CLIC & SCORE ======================
function tileClicked(i, j){
    if(tile[i][j] == 0){
        alert("Perdu !");
        perdu = true;
    } else {
        score = (score === 0) ? tile[i][j] : score * tile[i][j];
    }
}

function majScore(){
    document.querySelector("h2").textContent = 'Score : ' + score;
    document.querySelector("h3").textContent = 'Max Score : ' + scoreMax;

    // Victoire (toutes les cases non-voltorb révélées)
    if(score === scoreMax && scoreMax > 0) {
        perdu = true;                    // on bloque les clics
        alert("Félicitations ! Score maximum atteint 🎉");
    }
}

// ====================== ÉCOUTEURS ======================
const plateau = document.querySelector("#tile-set");

plateau.addEventListener("click", (e) => {
    if (perdu) return;

    const button = e.target.closest(".tile-item");
    if (!button) return;

    const position = button.className.slice(-2);

    if (!position.includes('6')) {
        const i = Number(position[0]);
        const j = Number(position[1]);

        Array.from(button.children).forEach(child => {
            child.classList.remove("hidden");
        });

        tileClicked(i, j);
        majScore();
    }
});

document.querySelector("button").addEventListener("click", drawTile);