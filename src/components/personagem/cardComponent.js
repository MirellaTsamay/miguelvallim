import criarImagemPersonagem from "./imagemComponent";
import { criarBotaoFavorito } from "./buttonComponent";

import { salvarFavorito, removerFavorito, ehFavorito } from "../../storage/personagem/favoritos.storage";
export default function criarCardPersonagem(personagem){
    const card = document.createElement('div');
    card.className = 'card personagem-card border-0';

    const imageContainer = document.createElement('div');
    imageContainer.className = 'position-relative overflow-hidden';

    const image = criarImagemPersonagem(personagem);
    image.classList.add('personagem-img');

    const btnContainer = document.createElement('div');
    btnContainer.className = 'position-absolute top-0 end-0 m-2';

    let favorito = ehFavorito(personagem);
    if(favorito) {
        card.classList.add('favorito');
    }

    const button = criarBotaoFavorito(favorito);

    button.addEventListener('click', ()=>{
        favorito = !favorito;

        card.classList.toggle('favorito', favorito);

        if (favorito){
            salvarFavorito(personagem);

        }else{
            removerFavorito(personagem);
        }
    });

    btnContainer.appendChild(button);

    imageContainer.append(image, btnContainer);
    
    const cardBody = document.createElement('div');
    cardBody.className = 'card-body';

    const casa = document.createElement('span');
    casa.className = 'text-uppercase small fw-bold text-warning';
    casa.innerHTML = personagem.house || 'Desconhecida';

    const nome = document.createElement('h5');
    nome.className = 'card-tittle fw-bold mt-1 mb-2';
    nome.innerText = personagem.name;

    cardBody.append(casa, nome);

    card.append(imageContainer, cardBody);
    return card;

}