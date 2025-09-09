
class AbrigoAnimais {
  constructor() {
    // Lista de animais do abrigo
    this.animais = {
      Rex: { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
      Mimi: { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      Fofo: { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      Zero: { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      Bola: { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      Bebe: { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      Loco: { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] },
    };

    // Lista de brinquedos válidos
    this.brinquedosValidos = new Set([
      'RATO',
      'BOLA',
      'LASER',
      'CAIXA',
      'NOVELO',
      'SKATE',
    ]);
  }

  // Função auxiliar: verifica se uma lista segue a ordem desejada
  contemOrdem(listaPessoa, listaAnimal) {
    let i = 0;
    for (let brinquedo of listaPessoa) {
      if (brinquedo === listaAnimal[i]) {
        i++;
      }
      if (i === listaAnimal.length) return true;
    }
    return i === listaAnimal.length;
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    try {
      // --- Preparação ---
      let listaPessoa1 = brinquedosPessoa1.split(',').map(b => b.trim());
      let listaPessoa2 = brinquedosPessoa2.split(',').map(b => b.trim());
      let listaAnimais = ordemAnimais.split(',').map(a => a.trim());

      // --- Validações ---
      // Brinquedos duplicados ou inválidos
      let todosBrinquedos = [...listaPessoa1, ...listaPessoa2];
      let setBrinquedos = new Set(todosBrinquedos);
      if (setBrinquedos.size !== todosBrinquedos.length) {
        return { erro: 'Brinquedo inválido' };
      }
      for (let b of todosBrinquedos) {
        if (!this.brinquedosValidos.has(b)) {
          return { erro: 'Brinquedo inválido' };
        }
      }

      // Animais duplicados ou inválidos
      let setAnimais = new Set(listaAnimais);
      if (setAnimais.size !== listaAnimais.length) {
        return { erro: 'Animal inválido' };
      }
      for (let a of listaAnimais) {
        if (!this.animais[a]) {
          return { erro: 'Animal inválido' };
        }
      }

      // Controle de quantos animais cada pessoa já levou
      let adotadosPessoa1 = 0;
      let adotadosPessoa2 = 0;

      // Resultado parcial
      let resultado = [];

      // --- Regras de adoção ---
      for (let animalNome of listaAnimais) {
        let animal = this.animais[animalNome];
        let ficaCom = 'abrigo';

        if (animalNome === 'Loco') {
          // Loco precisa de companhia (só vai se a pessoa já tiver 1)
          let podePessoa1 = adotadosPessoa1 > 0 && adotadosPessoa1 < 3;
          let podePessoa2 = adotadosPessoa2 > 0 && adotadosPessoa2 < 3;
          if (podePessoa1 && !podePessoa2) {
            ficaCom = 'pessoa 1';
            adotadosPessoa1++;
          } else if (podePessoa2 && !podePessoa1) {
            ficaCom = 'pessoa 2';
            adotadosPessoa2++;
          }
        } else {
          // Verifica se as pessoas cumprem a ordem dos brinquedos
          let pessoa1Ok =
            this.contemOrdem(listaPessoa1, animal.brinquedos) &&
            adotadosPessoa1 < 3;
          let pessoa2Ok =
            this.contemOrdem(listaPessoa2, animal.brinquedos) &&
            adotadosPessoa2 < 3;

          if (animal.tipo === 'gato') {
            // Gato não divide → precisa que apenas UMA pessoa atenda
            if (pessoa1Ok && !pessoa2Ok) {
              ficaCom = 'pessoa 1';
              adotadosPessoa1++;
            } else if (pessoa2Ok && !pessoa1Ok) {
              ficaCom = 'pessoa 2';
              adotadosPessoa2++;
            }
          } else {
            // Cão ou jabuti → se ambos conseguem, fica no abrigo
            if (pessoa1Ok && !pessoa2Ok) {
              ficaCom = 'pessoa 1';
              adotadosPessoa1++;
            } else if (pessoa2Ok && !pessoa1Ok) {
              ficaCom = 'pessoa 2';
              adotadosPessoa2++;
            }
          }
        }

        resultado.push(`${animalNome} - ${ficaCom}`);
      }

      // --- Ordena alfabeticamente os animais ---
      resultado.sort();

      return { lista: resultado };
    } catch (e) {
      return { erro: 'Erro inesperado' };
    }
  }
}

export { AbrigoAnimais as AbrigoAnimais };
