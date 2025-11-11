from typing import Optional

from src.core.entities.product import Product
from src.core.exceptions import ProductAlreadyExists, ProductNotFound
from src.core.interfaces.product_repository import ProductRepository
from src.core.interfaces.usecase_interface import UseCase


class UpdateProductUseCase(UseCase):
    """Use case responsible for updating an existing product."""

    def __init__(self, repository: ProductRepository):
        self._repository = repository

    def execute(
        self,
        product_id: int,
        nome: str,
        quantidade: Optional[int],
        valor: float,
    ) -> Product:
        # 1. Encontra o produto
        product = self._repository.get_by_id(product_id)
        if not product:
            raise ProductNotFound(
                f"Produto com id '{product_id}' não encontrado."
            )

        # 2. Verifica se o novo nome já está em uso por OUTRO produto
        existing_product_with_name = self._repository.get_by_name(nome)
        if (
            existing_product_with_name
            and existing_product_with_name.id != product_id
        ):
            raise ProductAlreadz
        
        # 3. Verifica se a quantidade é maior que zero
        if quantidade is not None and quantidade < 0:
            raise ValueError("A quantidade deve ser maior ou igual a zero.")

        # 4. Atualiza os dados do produto encontrado
        product.nome = nome
        product.quantidade = quantidade
        product.valor = valor

        # 5. Persiste a atualização
        updated_product = self._repository.update(product)
        return updated_product