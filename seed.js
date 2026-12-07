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
    ],
    "section": "food"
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
    ],
    "section": "food"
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
    ],
    "section": "food"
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
    ],
    "section": "food"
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
    ],
    "section": "food"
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
    ],
    "section": "food"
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
    ],
    "section": "food"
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
    ],
    "section": "food"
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
    ],
    "section": "food"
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
    ],
    "section": "food"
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
    ],
    "section": "food"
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
    ],
    "section": "food"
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
    ],
    "section": "food"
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
    ],
    "section": "food"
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
    ],
    "section": "food"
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
    ],
    "section": "food"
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
    ],
    "section": "food"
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
    ],
    "section": "food"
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
    ],
    "section": "food"
   },
   {
    "id": "bar-refreshers",
    "name": "Refreshers",
    "section": "bar",
    "items": [
     {
      "id": "bar-refreshers--mineral-water",
      "name": "Mineral Water",
      "description": "",
      "type": "drink",
      "available": true,
      "prices": [],
      "priceText": "MRP"
     },
     {
      "id": "bar-refreshers--coke-sprite-diet-coke-can",
      "name": "Coke / Sprite / Diet Coke (Can)",
      "description": "",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 149
       }
      ]
     },
     {
      "id": "bar-refreshers--tonic-water",
      "name": "Tonic Water",
      "description": "",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 149
       }
      ]
     },
     {
      "id": "bar-refreshers--ginger-ale",
      "name": "Ginger Ale",
      "description": "",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 149
       }
      ]
     },
     {
      "id": "bar-refreshers--red-bull",
      "name": "Red Bull",
      "description": "",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 299
       }
      ]
     },
     {
      "id": "bar-refreshers--fresh-lemon-water-soda",
      "name": "Fresh Lemon Water / Soda",
      "description": "",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "Water",
        "amount": 149
       },
       {
        "label": "Soda",
        "amount": 199
       }
      ]
     },
     {
      "id": "bar-refreshers--choice-of-juice",
      "name": "Choice of Juice",
      "description": "Orange, pineapple, mango and more",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 199
       }
      ]
     },
     {
      "id": "bar-refreshers--classic-lemon-iced-tea",
      "name": "Classic Lemon Iced Tea",
      "description": "",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 249
       }
      ]
     },
     {
      "id": "bar-refreshers--peach-iced-tea",
      "name": "Peach Iced Tea",
      "description": "",
      "type": "drink",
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
    "id": "bar-hot-coffee",
    "name": "Hot Coffee",
    "section": "bar",
    "items": [
     {
      "id": "bar-hot-coffee--espresso",
      "name": "Espresso",
      "description": "",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 190
       }
      ]
     },
     {
      "id": "bar-hot-coffee--americano",
      "name": "Americano",
      "description": "",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 210
       }
      ]
     },
     {
      "id": "bar-hot-coffee--cappuccino",
      "name": "Cappuccino",
      "description": "",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 250
       }
      ]
     },
     {
      "id": "bar-hot-coffee--latte",
      "name": "Latte",
      "description": "",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 240
       }
      ]
     },
     {
      "id": "bar-hot-coffee--macchiato",
      "name": "Macchiato",
      "description": "",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 250
       }
      ]
     },
     {
      "id": "bar-hot-coffee--mocha",
      "name": "Mocha",
      "description": "",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 280
       }
      ]
     },
     {
      "id": "bar-hot-coffee--flat-white",
      "name": "Flat White",
      "description": "",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 240
       }
      ]
     }
    ]
   },
   {
    "id": "bar-flavoured-hot-coffee",
    "name": "Flavoured Hot Coffee",
    "section": "bar",
    "items": [
     {
      "id": "bar-flavoured-hot-coffee--caramel-latte",
      "name": "Caramel Latte",
      "description": "",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 280
       }
      ]
     },
     {
      "id": "bar-flavoured-hot-coffee--vanilla-cappuccino",
      "name": "Vanilla Cappuccino",
      "description": "",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 280
       }
      ]
     },
     {
      "id": "bar-flavoured-hot-coffee--hazelnut-mocha",
      "name": "Hazelnut Mocha",
      "description": "",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 280
       }
      ]
     }
    ]
   },
   {
    "id": "bar-cold-coffee",
    "name": "Cold Coffee",
    "section": "bar",
    "items": [
     {
      "id": "bar-cold-coffee--iced-americano",
      "name": "Iced Americano",
      "description": "",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 260
       }
      ]
     },
     {
      "id": "bar-cold-coffee--iced-latte",
      "name": "Iced Latte",
      "description": "",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 280
       }
      ]
     },
     {
      "id": "bar-cold-coffee--classic-cold-coffee",
      "name": "Classic Cold Coffee",
      "description": "",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 280
       }
      ]
     },
     {
      "id": "bar-cold-coffee--cold-coffee-with-ice-cream",
      "name": "Cold Coffee with Ice Cream",
      "description": "",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 300
       }
      ]
     },
     {
      "id": "bar-cold-coffee--mocha-frappe",
      "name": "Mocha Frappe",
      "description": "",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 280
       }
      ]
     },
     {
      "id": "bar-cold-coffee--caramel-cold-coffee",
      "name": "Caramel Cold Coffee",
      "description": "",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 300
       }
      ]
     },
     {
      "id": "bar-cold-coffee--chocolate-cold-coffee",
      "name": "Chocolate Cold Coffee",
      "description": "",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 300
       }
      ]
     }
    ]
   },
   {
    "id": "bar-shakes",
    "name": "Shakes",
    "section": "bar",
    "items": [
     {
      "id": "bar-shakes--oreo-shake",
      "name": "Oreo Shake",
      "description": "",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 299
       }
      ]
     },
     {
      "id": "bar-shakes--kit-kat-shake",
      "name": "Kit Kat Shake",
      "description": "",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 299
       }
      ]
     },
     {
      "id": "bar-shakes--choco-peanut-bolt",
      "name": "Choco Peanut Bolt",
      "description": "",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 299
       }
      ]
     },
     {
      "id": "bar-shakes--vanilla-shake",
      "name": "Vanilla Shake",
      "description": "",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 299
       }
      ]
     },
     {
      "id": "bar-shakes--chocolate-shake",
      "name": "Chocolate Shake",
      "description": "",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 299
       }
      ]
     },
     {
      "id": "bar-shakes--banana-shake",
      "name": "Banana Shake",
      "description": "",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 299
       }
      ]
     },
     {
      "id": "bar-shakes--mixed-berries-shake",
      "name": "Mixed Berries Shake",
      "description": "",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 299
       }
      ]
     },
     {
      "id": "bar-shakes--brownie-shake",
      "name": "Brownie Shake",
      "description": "",
      "type": "drink",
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
    "id": "bar-mocktails",
    "name": "Mocktails",
    "section": "bar",
    "items": [
     {
      "id": "bar-mocktails--litchi-lagaan",
      "name": "Litchi Lagaan",
      "description": "Litchi & orange juice, yuzu purée, lemon juice, sparkling water",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 299
       }
      ]
     },
     {
      "id": "bar-mocktails--sunder-sangam",
      "name": "Sunder Sangam",
      "description": "Orange juice, ginger juice, peach syrup, mint, lemon wedge, ginger ale",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 299
       }
      ]
     },
     {
      "id": "bar-mocktails--seb-sutra",
      "name": "Seb Sutra",
      "description": "Apple juice, basil leaf, lemon juice, honey, sparkling water",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 299
       }
      ]
     },
     {
      "id": "bar-mocktails--hawa-hawai-high",
      "name": "Hawa Hawai High",
      "description": "Pineapple juice, passion fruit, jalapeño brine, lemon juice, ginger ale",
      "type": "drink",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 299
       }
      ]
     },
     {
      "id": "bar-mocktails--amrood-masala",
      "name": "Amrood Masala",
      "description": "Guava juice, Worcestershire sauce, Tabasco, salt, black pepper",
      "type": "drink",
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
    "id": "bar-signature-cocktails",
    "name": "Signature Cocktails",
    "section": "bar",
    "items": [
     {
      "id": "bar-signature-cocktails--pahadi-punch",
      "name": "Pahadi Punch",
      "description": "Vodka, condensed milk, parsley syrup, citric solution, wine foam. Herbal, rich, caramelised.",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 599
       }
      ]
     },
     {
      "id": "bar-signature-cocktails--gulabi-ras",
      "name": "Gulabi Ras",
      "description": "Strawberry vodka, lemongrass, sweet & sour, egg. Slightly tart, citrusy.",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 599
       }
      ]
     },
     {
      "id": "bar-signature-cocktails--ayurtini",
      "name": "Ayurtini",
      "description": "Gin, Martini Bianco, Kalamata olive. Herbal, deep, briny, smoky.",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 599
       }
      ]
     },
     {
      "id": "bar-signature-cocktails--sage-saanjh",
      "name": "Sage Saanjh",
      "description": "Sage-infused gin, yuzu & peach, lemon juice, tonic water or sparkling wine. Sweet, herbal, refreshing.",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 599
       }
      ]
     },
     {
      "id": "bar-signature-cocktails--jeera-junoon",
      "name": "Jeera Junoon",
      "description": "Coriander-infused gin, house-made cumin syrup, lemon juice, tonic water.",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 599
       }
      ]
     },
     {
      "id": "bar-signature-cocktails--toffee-tadka",
      "name": "Toffee Tadka",
      "description": "Butter-washed whiskey, caramel syrup, lemon juice, egg white. Toasty, rich, buttery.",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 599
       }
      ]
     },
     {
      "id": "bar-signature-cocktails--sufiyana-sip",
      "name": "Sufiyana Sip",
      "description": "Jim Beam, tarragon syrup, pineapple juice, lemon juice. Anise-like, herbal, tropical, spicy.",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 599
       }
      ]
     },
     {
      "id": "bar-signature-cocktails--street-sour",
      "name": "Street Sour",
      "description": "Tequila, kala khatta, Indian spices, lemon juice, ginger ale. Sweet, spicy, citrusy.",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 599
       }
      ]
     }
    ]
   },
   {
    "id": "bar-vodka",
    "name": "Vodka",
    "section": "bar",
    "items": [
     {
      "id": "bar-vodka--absolut",
      "name": "Absolut",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "60 ml",
        "amount": 490
       },
       {
        "label": "180 ml",
        "amount": 1375
       },
       {
        "label": "Bottle",
        "amount": 4620
       }
      ]
     },
     {
      "id": "bar-vodka--grey-goose",
      "name": "Grey Goose",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "60 ml",
        "amount": 710
       },
       {
        "label": "180 ml",
        "amount": 1980
       },
       {
        "label": "Bottle",
        "amount": 7150
       }
      ]
     }
    ]
   },
   {
    "id": "bar-gin",
    "name": "Gin",
    "section": "bar",
    "items": [
     {
      "id": "bar-gin--bombay-sapphire",
      "name": "Bombay Sapphire",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "60 ml",
        "amount": 450
       },
       {
        "label": "180 ml",
        "amount": 1150
       },
       {
        "label": "Bottle",
        "amount": 4620
       }
      ]
     },
     {
      "id": "bar-gin--stranger-sons",
      "name": "Stranger & Sons",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "60 ml",
        "amount": 450
       },
       {
        "label": "180 ml",
        "amount": 1150
       },
       {
        "label": "Bottle",
        "amount": 4620
       }
      ]
     },
     {
      "id": "bar-gin--samsara",
      "name": "Samsara",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "60 ml",
        "amount": 600
       },
       {
        "label": "180 ml",
        "amount": 1650
       },
       {
        "label": "Bottle",
        "amount": 6050
       }
      ]
     }
    ]
   },
   {
    "id": "bar-rum",
    "name": "Rum",
    "section": "bar",
    "items": [
     {
      "id": "bar-rum--bacardi-white",
      "name": "Bacardi White",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "60 ml",
        "amount": 299
       },
       {
        "label": "180 ml",
        "amount": 799
       },
       {
        "label": "Bottle",
        "amount": 2999
       }
      ]
     },
     {
      "id": "bar-rum--old-monk",
      "name": "Old Monk",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "60 ml",
        "amount": 249
       },
       {
        "label": "180 ml",
        "amount": 699
       },
       {
        "label": "Bottle",
        "amount": 2499
       }
      ]
     }
    ]
   },
   {
    "id": "bar-tequila",
    "name": "Tequila",
    "section": "bar",
    "items": [
     {
      "id": "bar-tequila--patr-n-silver",
      "name": "Patrón Silver",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "60 ml",
        "amount": 930
       },
       {
        "label": "180 ml",
        "amount": 2475
       },
       {
        "label": "Bottle",
        "amount": 9350
       }
      ]
     },
     {
      "id": "bar-tequila--camino-gold",
      "name": "Camino Gold",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "60 ml",
        "amount": 550
       },
       {
        "label": "180 ml",
        "amount": 1480
       },
       {
        "label": "Bottle",
        "amount": 4950
       }
      ]
     },
     {
      "id": "bar-tequila--camino-silver",
      "name": "Camino Silver",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "60 ml",
        "amount": 490
       },
       {
        "label": "180 ml",
        "amount": 1320
       },
       {
        "label": "Bottle",
        "amount": 4620
       }
      ]
     }
    ]
   },
   {
    "id": "bar-blended-scotch-whisky",
    "name": "Blended Scotch Whisky",
    "section": "bar",
    "items": [
     {
      "id": "bar-blended-scotch-whisky--johnnie-walker-black-label",
      "name": "Johnnie Walker Black Label",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "60 ml",
        "amount": 650
       },
       {
        "label": "180 ml",
        "amount": 1870
       },
       {
        "label": "Bottle",
        "amount": 6820
       }
      ]
     },
     {
      "id": "bar-blended-scotch-whisky--johnnie-walker-red-label",
      "name": "Johnnie Walker Red Label",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "60 ml",
        "amount": 480
       },
       {
        "label": "180 ml",
        "amount": 1320
       },
       {
        "label": "Bottle",
        "amount": 5170
       }
      ]
     },
     {
      "id": "bar-blended-scotch-whisky--chivas-regal-12-year",
      "name": "Chivas Regal 12 Year",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "60 ml",
        "amount": 650
       },
       {
        "label": "180 ml",
        "amount": 1870
       },
       {
        "label": "Bottle",
        "amount": 6820
       }
      ]
     },
     {
      "id": "bar-blended-scotch-whisky--teacher-s-50",
      "name": "Teacher's 50",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "60 ml",
        "amount": 490
       },
       {
        "label": "180 ml",
        "amount": 1320
       },
       {
        "label": "Bottle",
        "amount": 5170
       }
      ]
     },
     {
      "id": "bar-blended-scotch-whisky--100-pipers",
      "name": "100 Pipers",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "60 ml",
        "amount": 490
       },
       {
        "label": "180 ml",
        "amount": 1320
       },
       {
        "label": "Bottle",
        "amount": 5170
       }
      ]
     }
    ]
   },
   {
    "id": "bar-single-malt-whisky",
    "name": "Single Malt Whisky",
    "section": "bar",
    "items": [
     {
      "id": "bar-single-malt-whisky--glenlivet-12-year",
      "name": "Glenlivet 12 Year",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "60 ml",
        "amount": 1040
       },
       {
        "label": "180 ml",
        "amount": 3025
       },
       {
        "label": "Bottle",
        "amount": 10450
       }
      ]
     },
     {
      "id": "bar-single-malt-whisky--indri",
      "name": "Indri",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "60 ml",
        "amount": 1040
       },
       {
        "label": "180 ml",
        "amount": 3025
       },
       {
        "label": "Bottle",
        "amount": 10450
       }
      ]
     }
    ]
   },
   {
    "id": "bar-world-whisky",
    "name": "World Whisky",
    "section": "bar",
    "items": [
     {
      "id": "bar-world-whisky--jameson",
      "name": "Jameson",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "60 ml",
        "amount": 490
       },
       {
        "label": "180 ml",
        "amount": 1320
       },
       {
        "label": "Bottle",
        "amount": 5170
       }
      ]
     },
     {
      "id": "bar-world-whisky--jim-beam",
      "name": "Jim Beam",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "60 ml",
        "amount": 490
       },
       {
        "label": "180 ml",
        "amount": 1320
       },
       {
        "label": "Bottle",
        "amount": 5170
       }
      ]
     },
     {
      "id": "bar-world-whisky--jack-daniel-s",
      "name": "Jack Daniel's",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "60 ml",
        "amount": 710
       },
       {
        "label": "180 ml",
        "amount": 1925
       },
       {
        "label": "Bottle",
        "amount": 7150
       }
      ]
     }
    ]
   },
   {
    "id": "bar-red-wine",
    "name": "Red Wine",
    "section": "bar",
    "items": [
     {
      "id": "bar-red-wine--jacob-s-creek-shiraz",
      "name": "Jacob's Creek Shiraz",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "Glass",
        "amount": 649
       },
       {
        "label": "Bottle",
        "amount": 2999
       }
      ]
     },
     {
      "id": "bar-red-wine--sula-cabernet-shiraz",
      "name": "Sula Cabernet Shiraz",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "Glass",
        "amount": 499
       },
       {
        "label": "Bottle",
        "amount": 2299
       }
      ]
     },
     {
      "id": "bar-red-wine--fratelli-shiraz",
      "name": "Fratelli Shiraz",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "Glass",
        "amount": 499
       },
       {
        "label": "Bottle",
        "amount": 2299
       }
      ]
     }
    ]
   },
   {
    "id": "bar-white-wine",
    "name": "White Wine",
    "section": "bar",
    "items": [
     {
      "id": "bar-white-wine--jacob-s-creek-chardonnay",
      "name": "Jacob's Creek Chardonnay",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "Glass",
        "amount": 649
       },
       {
        "label": "Bottle",
        "amount": 2999
       }
      ]
     },
     {
      "id": "bar-white-wine--sula-sauvignon-blanc",
      "name": "Sula Sauvignon Blanc",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "Glass",
        "amount": 499
       },
       {
        "label": "Bottle",
        "amount": 2299
       }
      ]
     },
     {
      "id": "bar-white-wine--fratelli-sauvignon-blanc",
      "name": "Fratelli Sauvignon Blanc",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "Glass",
        "amount": 499
       },
       {
        "label": "Bottle",
        "amount": 2299
       }
      ]
     }
    ]
   },
   {
    "id": "bar-sparkling-wine",
    "name": "Sparkling Wine",
    "section": "bar",
    "items": [
     {
      "id": "bar-sparkling-wine--sula-brut",
      "name": "Sula Brut",
      "description": "Bottle",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 4999
       }
      ]
     },
     {
      "id": "bar-sparkling-wine--cinzano-prosecco",
      "name": "Cinzano Prosecco",
      "description": "Bottle",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "",
        "amount": 4999
       }
      ]
     }
    ]
   },
   {
    "id": "bar-liqueurs",
    "name": "Liqueurs",
    "section": "bar",
    "items": [
     {
      "id": "bar-liqueurs--j-germeister",
      "name": "Jägermeister",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "60 ml",
        "amount": 599
       },
       {
        "label": "Bottle",
        "amount": 6999
       }
      ]
     },
     {
      "id": "bar-liqueurs--baileys",
      "name": "Baileys",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "60 ml",
        "amount": 499
       },
       {
        "label": "Bottle",
        "amount": 4999
       }
      ]
     }
    ]
   },
   {
    "id": "bar-beers",
    "name": "Beers",
    "section": "bar",
    "items": [
     {
      "id": "bar-beers--kingfisher-premium",
      "name": "Kingfisher Premium",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "330 ml",
        "amount": 349
       },
       {
        "label": "Bucket",
        "amount": 1499
       }
      ]
     },
     {
      "id": "bar-beers--kingfisher-ultra",
      "name": "Kingfisher Ultra",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "330 ml",
        "amount": 399
       },
       {
        "label": "Bucket",
        "amount": 1799
       }
      ]
     },
     {
      "id": "bar-beers--budweiser",
      "name": "Budweiser",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "330 ml",
        "amount": 399
       },
       {
        "label": "Bucket",
        "amount": 1799
       }
      ]
     },
     {
      "id": "bar-beers--corona",
      "name": "Corona",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "330 ml",
        "amount": 549
       },
       {
        "label": "Bucket",
        "amount": 2499
       }
      ]
     }
    ]
   },
   {
    "id": "bar-breezers",
    "name": "Breezers",
    "section": "bar",
    "items": [
     {
      "id": "bar-breezers--cranberry",
      "name": "Cranberry",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "275 ml",
        "amount": 299
       },
       {
        "label": "Bucket",
        "amount": 1299
       }
      ]
     },
     {
      "id": "bar-breezers--jamaican",
      "name": "Jamaican",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "275 ml",
        "amount": 299
       },
       {
        "label": "Bucket",
        "amount": 1299
       }
      ]
     },
     {
      "id": "bar-breezers--blueberry",
      "name": "Blueberry",
      "description": "",
      "type": "alcohol",
      "available": true,
      "prices": [
       {
        "label": "275 ml",
        "amount": 299
       },
       {
        "label": "Bucket",
        "amount": 1299
       }
      ]
     }
    ]
   }
  ],
  "barSeeded": true,
  "beveragesAdded": true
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
  "footerNote": "Prices are in INR. Government taxes as applicable.",
  "barNote": "Alcohol is served only to guests of legal drinking age (21+ in Rajasthan). Please drink responsibly.",
  "aboutText": "",
  "address": "Grandrossé Rooftop, Imli Ghat, Old City, Udaipur",
  "hours": "Open daily · 11 AM – 11 PM"
 }
};
