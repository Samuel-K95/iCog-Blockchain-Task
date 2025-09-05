// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract Marketplace {
    string public name;
    uint public productCount = 0;
    mapping(uint => Product) public products;

    struct Product {
        uint id;
        string name;
        uint price;
        address payable owner;
        bool purchased;
    }

    event ProductCreated(
        uint id,
        string name,
        uint price,
        address payable owner,
        bool purchased
    );

    event ProductPurchased(
        uint id,
        string name,
        uint price,
        address payable owner,
        bool purchased
    );

    constructor() {
        name = "Marketplace";
    }

    function createProduct(string memory _name, uint _price) public {
        require(bytes(_name).length > 0);

        require(_price > 0);
        productCount++;

        products[productCount] = Product({
            id: productCount,
            name: _name,
            price: _price,
            owner: payable(msg.sender),
            purchased: false
        });

        emit ProductCreated(
            productCount,
            _name,
            _price,
            products[productCount].owner,
            false
        );
    }

    function purchaseProduct(uint _id) public payable {
        Product memory _product = products[_id];
        require(_product.id > 0 && _product.id <= productCount);
        require(msg.value >= _product.price);
        require(!_product.purchased);

        address payable _seller = _product.owner;
        require(
            msg.sender != _product.owner,
            "Seller cannot purchase their own product"
        );

        _product.owner = payable(msg.sender);
        _product.purchased = true;
        _seller.transfer(msg.value);

        products[_id] = _product;

        emit ProductPurchased(
            _id,
            _product.name,
            _product.price,
            _product.owner,
            _product.purchased
        );
    }
}
