     function tamanhoTexto(botao) {
            // obtem todos os elementos do paragrafo (p) da pagina
            let p = document.querySelectorAll("p");
            // para cada elemento "p"
            for (let i = 0; i < p.length; i++) {
                //obtem o tamanho da fonte do paragrafo atual
                let tamanhoAtual = parseFloat(window.getComputedStyle(p[i]).fontSize);

                //aumenta ou diminui o tamanho da fonte dependendo do texto do botão
                if (botao.textContent == "A+") {
                    //aumenta 2px o tamanho da fonte do paragrafo atual
                    p[i].style.fontSize = (tamanhoAtual + 2) + "px";
                } else if (botao.textContent == "A-") {
                    //diminui 2px o tamanho da fonte do paragrafo atual
                    p[i].style.fontSize = (tamanhoAtual - 2) + "px";
                }
            }
        }
   