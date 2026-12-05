// Starting menu and settings. Used the first time the app runs
// (the admin panel's saved version takes over after that).
module.exports = {
 "menu": {
  "currency": "₹",
  "categories": [
   {
    "id": "salads",
    "name": "Salads",
    "items": [
     {
      "id": "salads--greek-smoked-salad",
      "name": "Greek Smoked Salad",
      "description": "Cherry tomatoes, cucumber, onion, feta cheese, iceberg lettuce, salt & pepper",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 299
       }
      ]
     },
     {
      "id": "salads--caesar-salad",
      "name": "Caesar Salad",
      "description": "Romaine lettuce, croutons, parmesan cheese, lemon, olive oil, salt & pepper",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 299
       }
      ]
     },
     {
      "id": "salads--green-salad",
      "name": "Green Salad",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 199
       }
      ]
     },
     {
      "id": "salads--add-chicken",
      "name": "Add Chicken",
      "description": "Add grilled chicken to any salad",
      "type": "nonveg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 99
       }
      ]
     }
    ]
   },
   {
    "id": "soups",
    "name": "Soups",
    "items": [
     {
      "id": "soups--sundried-tomato",
      "name": "Sundried Tomato",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 299
       }
      ]
     },
     {
      "id": "soups--hot-and-sour",
      "name": "Hot and Sour",
      "description": "",
      "type": "both",
      "available": true,
      "prices": [
       {
        "label": "Veg",
        "amount": 299
       },
       {
        "label": "Non-Veg",
        "amount": 349
       }
      ]
     },
     {
      "id": "soups--manchow",
      "name": "Manchow",
      "description": "",
      "type": "both",
      "available": true,
      "prices": [
       {
        "label": "Veg",
        "amount": 299
       },
       {
        "label": "Non-Veg",
        "amount": 349
       }
      ]
     },
     {
      "id": "soups--sweet-corn",
      "name": "Sweet Corn",
      "description": "",
      "type": "both",
      "available": true,
      "prices": [
       {
        "label": "Veg",
        "amount": 299
       },
       {
        "label": "Non-Veg",
        "amount": 349
       }
      ]
     }
    ]
   },
   {
    "id": "indian-veg-starters",
    "name": "Indian Veg Starters",
    "items": [
     {
      "id": "indian-veg-starters--paneer-tikka-achari",
      "name": "Paneer Tikka Achari",
      "description": "A juicy, tangy paneer marinated in pickled spices and grilled to perfection",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 425
       }
      ]
     },
     {
      "id": "indian-veg-starters--malai-paneer-tikka",
      "name": "Malai Paneer Tikka",
      "description": "A rich and creamy tikka made with paneer marinated in fresh cream, cheese and mild spices, then grilled",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 425
       }
      ]
     },
     {
      "id": "indian-veg-starters--classic-paneer-tikka",
      "name": "Classic Paneer Tikka",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 399
       }
      ]
     },
     {
      "id": "indian-veg-starters--tandoori-mushroom",
      "name": "Tandoori Mushroom",
      "description": "Juicy mushroom marinated in spicy yogurt and grilled to smoky perfection in a tandoor",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 450
       }
      ]
     },
     {
      "id": "indian-veg-starters--malai-broccoli",
      "name": "Malai Broccoli",
      "description": "Tender broccoli florets marinated in a creamy cheese and cashew, then grilled for a rich and flavourful delight",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 449
       }
      ]
     },
     {
      "id": "indian-veg-starters--dahi-ke-kabab",
      "name": "Dahi ke Kabab",
      "description": "A soft and creamy kabab made from hung curd, spices and herbs, lightly pan fried for a melt-in-mouth texture",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 425
       }
      ]
     },
     {
      "id": "indian-veg-starters--mushroom-galouti-kabab",
      "name": "Mushroom Galouti Kabab",
      "description": "Soft, spiced mushroom patties that melt in the mouth, Lucknowi style",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 425
       }
      ]
     },
     {
      "id": "indian-veg-starters--peanut-masala",
      "name": "Peanut Masala",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 199
       }
      ]
     },
     {
      "id": "indian-veg-starters--masala-papad",
      "name": "Masala Papad",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 199
       }
      ]
     },
     {
      "id": "indian-veg-starters--plain-papad",
      "name": "Plain Papad",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 99
       }
      ]
     }
    ]
   },
   {
    "id": "non-veg-starters",
    "name": "Non-Veg Starters",
    "items": [
     {
      "id": "non-veg-starters--tandoori-chicken",
      "name": "Tandoori Chicken",
      "description": "A classic Indian dish of chicken marinated in spiced yogurt and roasted in tandoor for a smoky and juicy flavour",
      "type": "nonveg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 599
       }
      ]
     },
     {
      "id": "non-veg-starters--chicken-tikka",
      "name": "Chicken Tikka",
      "description": "Juicy chicken marinated in spiced yogurt and grilled to smoky perfection",
      "type": "nonveg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 425
       }
      ]
     },
     {
      "id": "non-veg-starters--murgh-malai-tikka",
      "name": "Murgh Malai Tikka",
      "description": "Chicken chunks marinated in creamy malai, grilled to smoky perfection",
      "type": "nonveg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 425
       }
      ]
     },
     {
      "id": "non-veg-starters--murgh-barra",
      "name": "Murgh Barra",
      "description": "Juicy tandoori chicken, rich, smoky and spiced",
      "type": "nonveg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 425
       }
      ]
     },
     {
      "id": "non-veg-starters--mutton-seekh-kabab",
      "name": "Mutton Seekh Kabab",
      "description": "Juicy minced mutton skewers spiced to perfection and grilled",
      "type": "nonveg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 550
       }
      ]
     },
     {
      "id": "non-veg-starters--fish-tikka",
      "name": "Fish Tikka",
      "description": "",
      "type": "nonveg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 550
       }
      ]
     }
    ]
   },
   {
    "id": "platters",
    "name": "Platters",
    "items": [
     {
      "id": "platters--veg-platter",
      "name": "Veg Platter",
      "description": "4 pcs Tandoori Mushroom, 4 pcs Paneer Tikka, 4 pcs Malai Broccoli, 4 pcs Dahi ke Kabab",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 675
       }
      ]
     },
     {
      "id": "platters--non-veg-platter",
      "name": "Non-Veg Platter",
      "description": "3 pcs Tandoori Chicken, 3 Chicken Tikka, 3 Murg Malai Tikka, 3 pcs Mutton Seekh Kabab, 3 pcs Fish Tikka",
      "type": "nonveg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 799
       }
      ]
     },
     {
      "id": "platters--hummus-celebration",
      "name": "Hummus Celebration",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 599
       }
      ]
     },
     {
      "id": "platters--chakna-platter",
      "name": "Chakna Platter",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 499
       }
      ]
     }
    ]
   },
   {
    "id": "chinese-veg-starters",
    "name": "Chinese Veg Starters",
    "items": [
     {
      "id": "chinese-veg-starters--crispy-corn",
      "name": "Crispy Corn",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 299
       }
      ]
     },
     {
      "id": "chinese-veg-starters--honey-chilli-potato",
      "name": "Honey Chilli Potato",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 299
       }
      ]
     },
     {
      "id": "chinese-veg-starters--kung-pao-paneer",
      "name": "Kung Pao Paneer",
      "description": "Chinese stir fry of paneer, peppers and peanuts in a bold kung pao sauce",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 449
       }
      ]
     },
     {
      "id": "chinese-veg-starters--chilli-paneer",
      "name": "Chilli Paneer",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 355
       }
      ]
     },
     {
      "id": "chinese-veg-starters--veg-spring-roll",
      "name": "Veg Spring Roll",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 355
       }
      ]
     }
    ]
   },
   {
    "id": "momo-steamed",
    "name": "Momo (Steamed)",
    "items": [
     {
      "id": "momo-steamed--veg-momo",
      "name": "Veg Momo",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 299
       }
      ]
     },
     {
      "id": "momo-steamed--chicken-momo",
      "name": "Chicken Momo",
      "description": "",
      "type": "nonveg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 450
       }
      ]
     }
    ]
   },
   {
    "id": "continental-veg-starters",
    "name": "Continental Veg Starters",
    "items": [
     {
      "id": "continental-veg-starters--classic-fries",
      "name": "Classic Fries",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 199
       }
      ]
     },
     {
      "id": "continental-veg-starters--peri-peri-fries",
      "name": "Peri Peri Fries",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 275
       }
      ]
     },
     {
      "id": "continental-veg-starters--truffle-fries",
      "name": "Truffle Fries",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 275
       }
      ]
     },
     {
      "id": "continental-veg-starters--cheese-loaded-fries",
      "name": "Cheese Loaded Fries",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 275
       }
      ]
     },
     {
      "id": "continental-veg-starters--cheese-loaded-nachos",
      "name": "Cheese Loaded Nachos",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 375
       }
      ]
     },
     {
      "id": "continental-veg-starters--cheese-chilli-arancini",
      "name": "Cheese Chilli Arancini",
      "description": "Crispy fried rice balls filled with gooey cheese and a touch of spicy chilli",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 375
       }
      ]
     },
     {
      "id": "continental-veg-starters--chinese-chilli-toasty",
      "name": "Chinese Chilli Toasty",
      "description": "Golden-grilled bread loaded with molten cheese and a spicy chilli kick",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 299
       }
      ]
     },
     {
      "id": "continental-veg-starters--garlic-bread-cheese-garlic-bread",
      "name": "Garlic Bread / Cheese Garlic Bread",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 299
       }
      ]
     }
    ]
   },
   {
    "id": "sandwich",
    "name": "Sandwich",
    "items": [
     {
      "id": "sandwich--veg-sandwich",
      "name": "Veg Sandwich",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 199
       }
      ]
     },
     {
      "id": "sandwich--chicken-sandwich",
      "name": "Chicken Sandwich",
      "description": "",
      "type": "nonveg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 299
       }
      ]
     },
     {
      "id": "sandwich--veg-grilled-sandwich",
      "name": "Veg Grilled Sandwich",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 249
       }
      ]
     },
     {
      "id": "sandwich--chicken-grilled-sandwich",
      "name": "Chicken Grilled Sandwich",
      "description": "",
      "type": "nonveg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 299
       }
      ]
     }
    ]
   },
   {
    "id": "sushi",
    "name": "Sushi",
    "items": [
     {
      "id": "sushi--vegetable-tempura-roll",
      "name": "Vegetable Tempura Roll",
      "description": "Golden-crisp tempura vegetables, rolled in soft sushi rice with a whisper of umami",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "4 pcs",
        "amount": 399
       },
       {
        "label": "8 pcs",
        "amount": 699
       }
      ]
     },
     {
      "id": "sushi--asparagus-roll",
      "name": "Asparagus Roll",
      "description": "Crisp asparagus wrapped in seasoned rice and nori for a fresh, light bite",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "4 pcs",
        "amount": 399
       },
       {
        "label": "8 pcs",
        "amount": 699
       }
      ]
     },
     {
      "id": "sushi--chicken-tempura-roll",
      "name": "Chicken Tempura Roll",
      "description": "Crispy tempura-fried chicken wrapped in delicate rice and nori, drizzled with creamy sauces",
      "type": "nonveg",
      "available": true,
      "prices": [
       {
        "label": "4 pcs",
        "amount": 499
       },
       {
        "label": "8 pcs",
        "amount": 799
       }
      ]
     }
    ]
   },
   {
    "id": "pasta",
    "name": "Pasta",
    "items": [
     {
      "id": "pasta--alfredo",
      "name": "Alfredo",
      "description": "Penne / Spaghetti / Fettuccine",
      "type": "both",
      "available": true,
      "prices": [
       {
        "label": "Veg",
        "amount": 449
       },
       {
        "label": "Non-Veg",
        "amount": 549
       }
      ]
     },
     {
      "id": "pasta--arrabbiata",
      "name": "Arrabbiata",
      "description": "Penne / Spaghetti / Fettuccine",
      "type": "both",
      "available": true,
      "prices": [
       {
        "label": "Veg",
        "amount": 449
       },
       {
        "label": "Non-Veg",
        "amount": 549
       }
      ]
     },
     {
      "id": "pasta--parma-rosa",
      "name": "Parma Rosa",
      "description": "Rich and creamy pasta in a tangy tomato sauce. Penne / Spaghetti / Fettuccine",
      "type": "both",
      "available": true,
      "prices": [
       {
        "label": "Veg",
        "amount": 549
       },
       {
        "label": "Non-Veg",
        "amount": 595
       }
      ]
     },
     {
      "id": "pasta--creamy-pesto",
      "name": "Creamy Pesto",
      "description": "Penne / Spaghetti / Fettuccine",
      "type": "both",
      "available": true,
      "prices": [
       {
        "label": "Veg",
        "amount": 549
       },
       {
        "label": "Non-Veg",
        "amount": 600
       }
      ]
     },
     {
      "id": "pasta--aglio-e-olio",
      "name": "Aglio e Olio",
      "description": "Penne / Spaghetti / Fettuccine",
      "type": "both",
      "available": true,
      "prices": [
       {
        "label": "Veg",
        "amount": 549
       },
       {
        "label": "Non-Veg",
        "amount": 600
       }
      ]
     }
    ]
   },
   {
    "id": "veg-pizza",
    "name": "Veg Pizza",
    "items": [
     {
      "id": "veg-pizza--paneer-tikka-pizza",
      "name": "Paneer Tikka Pizza",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 499
       }
      ]
     },
     {
      "id": "veg-pizza--farm-house-pizza",
      "name": "Farm House Pizza",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 499
       }
      ]
     },
     {
      "id": "veg-pizza--margherita-pizza",
      "name": "Margherita Pizza",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 399
       }
      ]
     },
     {
      "id": "veg-pizza--sun-kissed-pizza",
      "name": "Sun Kissed Pizza",
      "description": "Golden crust with sun-dried tomatoes, molten cheese and fresh basil",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 525
       }
      ]
     }
    ]
   },
   {
    "id": "non-veg-pizza",
    "name": "Non-Veg Pizza",
    "items": [
     {
      "id": "non-veg-pizza--chicken-tikka-pizza",
      "name": "Chicken Tikka Pizza",
      "description": "",
      "type": "nonveg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 649
       }
      ]
     },
     {
      "id": "non-veg-pizza--bbq-chicken-pizza",
      "name": "BBQ Chicken Pizza",
      "description": "",
      "type": "nonveg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 649
       }
      ]
     }
    ]
   },
   {
    "id": "asian-mains",
    "name": "Asian Mains",
    "items": [
     {
      "id": "asian-mains--red-thai-curry",
      "name": "Red Thai Curry",
      "description": "",
      "type": "both",
      "available": true,
      "prices": [
       {
        "label": "Veg",
        "amount": 349
       },
       {
        "label": "Non-Veg",
        "amount": 449
       }
      ]
     },
     {
      "id": "asian-mains--hot-garlic",
      "name": "Hot Garlic",
      "description": "",
      "type": "both",
      "available": true,
      "prices": [
       {
        "label": "Veg",
        "amount": 349
       },
       {
        "label": "Non-Veg",
        "amount": 449
       }
      ]
     },
     {
      "id": "asian-mains--chilli-garlic-noodles",
      "name": "Chilli Garlic Noodles",
      "description": "",
      "type": "both",
      "available": true,
      "prices": [
       {
        "label": "Veg",
        "amount": 349
       },
       {
        "label": "Non-Veg",
        "amount": 399
       }
      ]
     },
     {
      "id": "asian-mains--hakka-noodles",
      "name": "Hakka Noodles",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 295
       }
      ]
     },
     {
      "id": "asian-mains--pad-thai-noodle",
      "name": "Pad Thai Noodle",
      "description": "Soft rice noodles mixed with veggies, tangy tamarind and crunchy peanuts",
      "type": "both",
      "available": true,
      "prices": [
       {
        "label": "Veg",
        "amount": 349
       },
       {
        "label": "Non-Veg",
        "amount": 449
       }
      ]
     },
     {
      "id": "asian-mains--fried-rice",
      "name": "Fried Rice",
      "description": "",
      "type": "both",
      "available": true,
      "prices": [
       {
        "label": "Veg",
        "amount": 300
       },
       {
        "label": "Non-Veg",
        "amount": 325
       }
      ]
     },
     {
      "id": "asian-mains--schezwan-fried-rice",
      "name": "Schezwan Fried Rice",
      "description": "",
      "type": "both",
      "available": true,
      "prices": [
       {
        "label": "Veg",
        "amount": 325
       },
       {
        "label": "Non-Veg",
        "amount": 349
       }
      ]
     }
    ]
   },
   {
    "id": "indian-main-course",
    "name": "Indian Main Course",
    "items": [
     {
      "id": "indian-main-course--paneer-lababdar",
      "name": "Paneer Lababdar",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 475
       }
      ]
     },
     {
      "id": "indian-main-course--paneer-tikka-masala",
      "name": "Paneer Tikka Masala",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 475
       }
      ]
     },
     {
      "id": "indian-main-course--kadhi-paneer",
      "name": "Kadhi Paneer",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 475
       }
      ]
     },
     {
      "id": "indian-main-course--paneer-makhani",
      "name": "Paneer Makhani",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 475
       }
      ]
     },
     {
      "id": "indian-main-course--mushroom-masala",
      "name": "Mushroom Masala",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 475
       }
      ]
     },
     {
      "id": "indian-main-course--mix-veg",
      "name": "Mix Veg",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 475
       }
      ]
     },
     {
      "id": "indian-main-course--malai-kofta",
      "name": "Malai Kofta",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 475
       }
      ]
     },
     {
      "id": "indian-main-course--dal-makhani",
      "name": "Dal Makhani",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 399
       }
      ]
     },
     {
      "id": "indian-main-course--dal-tadka",
      "name": "Dal Tadka",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 399
       }
      ]
     }
    ]
   },
   {
    "id": "indian-non-veg-main-course",
    "name": "Indian Non-Veg Main Course",
    "items": [
     {
      "id": "indian-non-veg-main-course--laal-maans",
      "name": "Laal Maans",
      "description": "",
      "type": "nonveg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 600
       }
      ]
     },
     {
      "id": "indian-non-veg-main-course--rogan-josh",
      "name": "Rogan Josh",
      "description": "",
      "type": "nonveg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 600
       }
      ]
     },
     {
      "id": "indian-non-veg-main-course--butter-chicken",
      "name": "Butter Chicken",
      "description": "",
      "type": "nonveg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 495
       }
      ]
     },
     {
      "id": "indian-non-veg-main-course--chicken-tikka-masala",
      "name": "Chicken Tikka Masala",
      "description": "",
      "type": "nonveg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 495
       }
      ]
     },
     {
      "id": "indian-non-veg-main-course--chicken-curry",
      "name": "Chicken Curry",
      "description": "",
      "type": "nonveg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 495
       }
      ]
     }
    ]
   },
   {
    "id": "egg",
    "name": "Egg",
    "items": [
     {
      "id": "egg--egg-bhurji",
      "name": "Egg Bhurji",
      "description": "",
      "type": "egg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 299
       }
      ]
     },
     {
      "id": "egg--egg-curry",
      "name": "Egg Curry",
      "description": "",
      "type": "egg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 399
       }
      ]
     }
    ]
   },
   {
    "id": "rice",
    "name": "Rice",
    "items": [
     {
      "id": "rice--jeera-rice",
      "name": "Jeera Rice",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 249
       }
      ]
     },
     {
      "id": "rice--steam-rice",
      "name": "Steam Rice",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 199
       }
      ]
     },
     {
      "id": "rice--veg-dum-biryani",
      "name": "Veg Dum Biryani",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 399
       }
      ]
     },
     {
      "id": "rice--chicken-dum-biryani",
      "name": "Chicken Dum Biryani",
      "description": "",
      "type": "nonveg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 459
       }
      ]
     },
     {
      "id": "rice--mutton-dum-biryani",
      "name": "Mutton Dum Biryani",
      "description": "",
      "type": "nonveg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 559
       }
      ]
     }
    ]
   },
   {
    "id": "breads",
    "name": "Breads",
    "items": [
     {
      "id": "breads--tandoori-plain-roti",
      "name": "Tandoori Plain Roti",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 35
       }
      ]
     },
     {
      "id": "breads--butter-roti",
      "name": "Butter Roti",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 45
       }
      ]
     },
     {
      "id": "breads--plain-naan",
      "name": "Plain Naan",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 110
       }
      ]
     },
     {
      "id": "breads--garlic-naan",
      "name": "Garlic Naan",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 120
       }
      ]
     },
     {
      "id": "breads--butter-naan",
      "name": "Butter Naan",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 120
       }
      ]
     },
     {
      "id": "breads--cheese-garlic-naan",
      "name": "Cheese Garlic Naan",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 160
       }
      ]
     },
     {
      "id": "breads--chilli-naan",
      "name": "Chilli Naan",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 160
       }
      ]
     },
     {
      "id": "breads--plain-laccha-paratha",
      "name": "Plain Laccha Paratha",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 120
       }
      ]
     },
     {
      "id": "breads--butter-laccha-paratha",
      "name": "Butter Laccha Paratha",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 145
       }
      ]
     },
     {
      "id": "breads--podina-laccha-paratha",
      "name": "Podina Laccha Paratha",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 145
       }
      ]
     },
     {
      "id": "breads--potato-kulcha",
      "name": "Potato Kulcha",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 150
       }
      ]
     },
     {
      "id": "breads--onion-kulcha",
      "name": "Onion Kulcha",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 150
       }
      ]
     },
     {
      "id": "breads--paneer-kulcha",
      "name": "Paneer Kulcha",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 175
       }
      ]
     },
     {
      "id": "breads--missi-roti",
      "name": "Missi Roti",
      "description": "",
      "type": "veg",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 65
       }
      ]
     }
    ]
   }
  ]
 },
 "settings": {
  "restaurantName": "Craveo",
  "tagline": "Crave More, Chill Hard",
  "instagram": "https://www.instagram.com/craveoudaipur",
  "googleReview": "https://share.google/5m3jG0Is4nWEPDeBd",
  "whatsapp": "919875190002",
  "phone": "+919875190002",
  "tables": 10,
  "siteUrl": "",
  "footerNote": "Prices are in INR. Government taxes as applicable."
 }
};
