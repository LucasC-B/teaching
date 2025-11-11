/*
  --------------------------------------------------------------------------------------
  Função para obter a lista existente do servidor via requisição GET
  --------------------------------------------------------------------------------------
*/
const getList = async () => {
  let url = 'http://127.0.0.1:5000/produtos';
  fetch(url, {
    method: 'get',
  })
    .then((response) => response.json())
    .then((data) => {
      data.produtos.forEach(item =>
        insertList(item.id, item.nome, item.quantidade, item.valor)
      );
    })
    .catch((error) => {
      console.error('Error:', error);
    });
};

/*
  --------------------------------------------------------------------------------------
  Chamada da função para carregamento inicial dos dados
  --------------------------------------------------------------------------------------
*/
getList();


/*
  --------------------------------------------------------------------------------------
  Função para colocar um item na lista do servidor via requisição POST
  --------------------------------------------------------------------------------------
*/
const postItem = async (inputProduct, inputQuantity, inputPrice) => {
  const formData = new FormData();
  formData.append('nome', inputProduct);
  formData.append('quantidade', inputQuantity);
  formData.append('valor', inputPrice);

  let url = 'http://127.0.0.1:5000/produto';
  fetch(url, {
    method: 'post',
    body: formData
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error('Erro ao adicionar item.');
      }
      return response.json();
    })
    .then((data) => {
      insertList(data.id, data.nome, data.quantidade, data.valor);
      alert("Item adicionado!");
    })
    .catch((error) => {
      console.error('Error:', error);
      alert(`Erro: ${error.message}`);
    });
};

// Criar config.py (Comentário original)


/*
  --------------------------------------------------------------------------------------
  Função para criar um botão close para cada item da lista
  --------------------------------------------------------------------------------------
*/
const insertButton = (parent) => {
  let span = document.createElement("span");
  let txt = document.createTextNode("\u00D7");
  span.className = "close";
  span.appendChild(txt);
  parent.appendChild(span);
};

/*
  --------------------------------------------------------------------------------------
  Função para criar um botão de editar
  --------------------------------------------------------------------------------------
*/
const insertEditButton = (parent) => {
  let span = document.createElement("span");
  let txt = document.createTextNode("\u270E");
  span.className = "edit";
  span.appendChild(txt);
  parent.appendChild(span);
};


/*
  --------------------------------------------------------------------------------------
  Função para remover um item da lista de acordo com o click no botão close
  --------------------------------------------------------------------------------------
*/
const removeElement = () => {
  let close = document.getElementsByClassName("close");
  let i;
  for (i = 0; i < close.length; i++) {
    close[i].onclick = function () {
      let row = this.parentElement.parentElement;
      const nomeItem = row.getElementsByTagName('td')[0].innerHTML;
      if (confirm("Você tem certeza?")) {
        row.remove();
        deleteItem(nomeItem);
        alert("Removido!");
      }
    };
  }
};

/*
  --------------------------------------------------------------------------------------
  Função para editar um item
  --------------------------------------------------------------------------------------
*/
const editElement = () => {
  let edit = document.getElementsByClassName("edit");
  let i;
  for (i = 0; i < edit.length; i++) {
    edit[i].onclick = function () {
      let row = this.parentElement.parentElement;
      let id = row.dataset.id;
      let cellNome = row.cells[0];
      let cellQtd = row.cells[1];
      let cellValor = row.cells[2];
      let buttonSpan = this;

      if (buttonSpan.className === 'edit') {
        let nome = cellNome.innerHTML;
        let qtd = cellQtd.innerHTML;
        let valor = cellValor.innerHTML;

        cellNome.innerHTML = `<input type='text' value='${nome}' style='width: 95%'>`;
        cellQtd.innerHTML = `<input type='number' value='${qtd}' style='width: 95%'>`;
        cellValor.innerHTML = `<input type='number' step='0.01' value='${valor}' style='width: 95%'>`;

        buttonSpan.className = 'save';
        buttonSpan.innerHTML = '\uD83D\uDCBE'; // '💾'
      } else if (buttonSpan.className === 'save') {
        let newNome = cellNome.children[0].value;
        let newQtd = cellQtd.children[0].value;
        let newValor = cellValor.children[0].value;

        updateItem(id, newNome, newQtd, newValor, () => {
          cellNome.innerHTML = newNome;
          cellQtd.innerHTML = newQtd;
          cellValor.innerHTML = newValor;
          buttonSpan.className = 'edit';
          buttonSpan.innerHTML = '\u270E';
          alert("Item atualizado!");
        });
      }
    };
  }
};


/*
  --------------------------------------------------------------------------------------
  Função para deletar um item da lista do servidor via requisição DELETE
  --------------------------------------------------------------------------------------
*/
const deleteItem = (item) => {
  console.log(item);
  let url = 'http://127.0.0.1:5000/produto?nome=' + encodeURIComponent(item);
  fetch(url, {
    method: 'delete'
  })
    .then((response) => response.json())
    .catch((error) => {
      console.error('Error:', error);
    });
};

/*
  --------------------------------------------------------------------------------------
  Função para o PUT (Update)
  --------------------------------------------------------------------------------------
*/
const updateItem = async (id, name, quantity, price, onSuccessCallback) => {
  const url = `http://127.0.0.1:5000/produto`;
  const body = {
    id: parseInt(id, 10),
    nome: name,
    quantidade: parseInt(quantity, 10),
    valor: parseFloat(price)
  };

  fetch(url, {
    method: 'put',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  })
    .then(response => {
      if (!response.ok) {
        throw new Error('Erro ao atualizar');
      }
      return response.json();
    })
    .then(data => {
      console.log('Update com sucesso:', data);
      onSuccessCallback();
    })
    .catch(error => {
      console.error('Error:', error);
      alert(`Erro: ${error.message}`);
    });
};


/*
  --------------------------------------------------------------------------------------
  Função para adicionar um novo item com nome, quantidade e valor 
  --------------------------------------------------------------------------------------
*/
const newItem = () => {
  let inputProduct = document.getElementById("newInput").value;
  let inputQuantity = document.getElementById("newQuantity").value;
  let inputPrice = document.getElementById("newPrice").value;

  if (inputProduct.trim() === '') {
    alert("Escreva o nome de um item!");
    return;
  }
  if (isNaN(inputQuantity) || isNaN(inputPrice) || inputQuantity === '' || inputPrice === '') {
    alert("Quantidade e valor precisam ser números válidos!");
    return;
  }

  postItem(inputProduct, inputQuantity, inputPrice);

  document.getElementById("newInput").value = "";
  document.getElementById("newQuantity").value = "";
  document.getElementById("newPrice").value = "";
};

/*
  --------------------------------------------------------------------------------------
  Função para inserir items na lista apresentada
  --------------------------------------------------------------------------------------
*/
const insertList = (id, nameProduct, quantity, price) => {
  var item = [nameProduct, quantity, price];
  var table = document.getElementById('myTable').getElementsByTagName('tbody')[0];
  var row = table.insertRow();
  row.setAttribute('data-id', id);

  for (var i = 0; i < item.length; i++) {
    var cel = row.insertCell(i);
    cel.textContent = item[i];
  }
  
  insertEditButton(row.insertCell(3));
  insertButton(row.insertCell(4));
  
  removeElement();
  editElement();
};