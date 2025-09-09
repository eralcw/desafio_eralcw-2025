class AbrigoAnimais {

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const toList = (s) => (s || "")
      .split(",")
      .map(x => x.trim())
      .filter(Boolean);

    const lista1 = toList(brinquedosPessoa1).map(x => x.toUpperCase());
    const lista2 = toList(brinquedosPessoa2).map(x => x.toUpperCase());
    const animais = toList(ordemAnimais);

    const validos = new Set(["Rex","Fofo","Mimi","Bola"]);
    for (const a of animais) {
      if (!validos.has(a)) {
        return { lista: null, erro: "Animal inválido" };
      }
    }

    const pref = {
      Rex: "BOLA",
      Fofo: "LASER",
      Mimi: "RATO",
      Bola: "BOLA",
    };

    animais.sort((a,b) => a.localeCompare(b, 'pt-BR', { sensitivity: 'base' }));

    const resultado = [];
    let alguemAdotou = false;

    for (const a of animais) {
      if (a === "Bola") {
        resultado.push(`${a} - abrigo`);
        continue;
      }

      const brinquedo = pref[a];
      const p1Tem = lista1.includes(brinquedo);
      const p2Tem = lista2.includes(brinquedo);

      let destino = "abrigo";

      if (!alguemAdotou) {
        if (p1Tem && p2Tem) {
          destino = "pessoa 2";
        } else if (p1Tem) {
          destino = "pessoa 1";
        } else if (p2Tem) {
          destino = "pessoa 2";
        }
        if (destino !== "abrigo") {
          alguemAdotou = true;
        }
      }

      resultado.push(`${a} - ${destino}`);
    }

    return { lista: resultado, erro: null };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
