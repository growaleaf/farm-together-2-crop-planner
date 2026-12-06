const CROPS = [
  {
    "name": "Lettuce",
    "seasons": [
      "Spring",
      "Summer",
      "Autumn",
      "Winter"
    ],
    "growthTime": "10 minutes",
    "growthMinutes": 10.0,
    "farmLevel": 1,
    "costPerPlot": 15,
    "yields": [
      "Greens"
    ],
    "requires": null
  },
  {
    "name": "Lombardy Cabbage",
    "seasons": [
      "Spring",
      "Winter"
    ],
    "growthTime": "12 minutes",
    "growthMinutes": 12.0,
    "farmLevel": 9,
    "costPerPlot": 100,
    "yields": [
      "Greens"
    ],
    "requires": "Lettuce Lv. 15"
  },
  {
    "name": "Green Cabbage",
    "seasons": [
      "Spring",
      "Autumn"
    ],
    "growthTime": "3 hours 30 minutes",
    "growthMinutes": 210.0,
    "farmLevel": 29,
    "costPerPlot": 1300,
    "yields": [
      "Greens"
    ],
    "requires": null
  },
  {
    "name": "Red Cabbage",
    "seasons": [
      "Autumn",
      "Winter"
    ],
    "growthTime": "3 hours",
    "growthMinutes": 180.0,
    "farmLevel": 42,
    "costPerPlot": 2150,
    "yields": [
      "Greens"
    ],
    "requires": "Green Cabbage Lv. 20"
  },
  {
    "name": "Savoy Cabbage",
    "seasons": [
      "Spring",
      "Summer"
    ],
    "growthTime": "4 hours 30 minutes",
    "growthMinutes": 270.0,
    "farmLevel": 56,
    "costPerPlot": 3850,
    "yields": [
      "Greens"
    ],
    "requires": "Green Cabbage Lv. 40; Red Cabbage Lv. 20"
  },
  {
    "name": "Brussels Sprouts",
    "seasons": [
      "Spring",
      "Summer",
      "Autumn",
      "Winter"
    ],
    "growthTime": "2 days",
    "growthMinutes": 2880.0,
    "farmLevel": 69,
    "costPerPlot": 12000,
    "yields": [
      "Greens"
    ],
    "requires": "Savoy Cabbage Lv. 20"
  },
  {
    "name": "Napa Cabbage",
    "seasons": [
      "Summer",
      "Autumn"
    ],
    "growthTime": "30 minutes",
    "growthMinutes": 30.0,
    "farmLevel": 78,
    "costPerPlot": 3000,
    "yields": [
      "Greens"
    ],
    "requires": "Green Cabbage Lv. 50"
  },
  {
    "name": "Radicchio",
    "seasons": [
      "Autumn",
      "Winter"
    ],
    "growthTime": "45 minutes",
    "growthMinutes": 45.0,
    "farmLevel": 94,
    "costPerPlot": 4525,
    "yields": [
      "Greens"
    ],
    "requires": "Napa Cabbage Lv. 20"
  },
  {
    "name": "Common Spinach",
    "seasons": [
      "Spring",
      "Winter"
    ],
    "growthTime": "1 day",
    "growthMinutes": 1440.0,
    "farmLevel": 42,
    "costPerPlot": 4500,
    "yields": [
      "Greens"
    ],
    "requires": null
  },
  {
    "name": "Red Spinach",
    "seasons": [
      "Autumn"
    ],
    "growthTime": "1 day 12 hours",
    "growthMinutes": 2160.0,
    "farmLevel": 73,
    "costPerPlot": 11900,
    "yields": [
      "Greens"
    ],
    "requires": "Common Spinach Lv. 20"
  },
  {
    "name": "Monterey Celery",
    "seasons": [
      "Spring"
    ],
    "growthTime": "6 hours",
    "growthMinutes": 360.0,
    "farmLevel": 85,
    "costPerPlot": 8000,
    "yields": [
      "Greens"
    ],
    "requires": null
  },
  {
    "name": "Golden Pascal Celery",
    "seasons": [
      "Spring",
      "Summer",
      "Autumn",
      "Winter"
    ],
    "growthTime": "7 hours",
    "growthMinutes": 420.0,
    "farmLevel": 102,
    "costPerPlot": 11200,
    "yields": [
      "Greens"
    ],
    "requires": "Monterey Celery Lv. 25"
  },
  {
    "name": "Chinese Pink Celery",
    "seasons": [
      "Spring",
      "Autumn"
    ],
    "growthTime": "5 hours",
    "growthMinutes": 300.0,
    "farmLevel": 142,
    "costPerPlot": 16500,
    "yields": [
      "Greens"
    ],
    "requires": "Monterey Celery Lv. 50; Golden Pascal Celery Lv. 25"
  },
  {
    "name": "Red Giant Celery",
    "seasons": [
      "Spring",
      "Autumn",
      "Winter"
    ],
    "growthTime": "6 hours",
    "growthMinutes": 360.0,
    "farmLevel": 163,
    "costPerPlot": 22000,
    "yields": [
      "Greens"
    ],
    "requires": "Monterey Celery Lv. 75; Golden Pascal Celery Lv. 50; Chinese Pink Celery Lv. 25"
  },
  {
    "name": "Corn",
    "seasons": [
      "Spring",
      "Summer",
      "Autumn",
      "Winter"
    ],
    "growthTime": "30 minutes",
    "growthMinutes": 30.0,
    "farmLevel": 1,
    "costPerPlot": 20,
    "yields": [
      "Grains"
    ],
    "requires": null
  },
  {
    "name": "Junin Corn",
    "seasons": [
      "Summer",
      "Autumn"
    ],
    "growthTime": "40 minutes",
    "growthMinutes": 40.0,
    "farmLevel": 13,
    "costPerPlot": 235,
    "yields": [
      "Grains"
    ],
    "requires": "Corn Lv. 15"
  },
  {
    "name": "Strawberry Red Corn",
    "seasons": [
      "Spring",
      "Winter"
    ],
    "growthTime": "1 hour",
    "growthMinutes": 60.0,
    "farmLevel": 34,
    "costPerPlot": 1075,
    "yields": [
      "Grains"
    ],
    "requires": "Corn Lv. 30; Junin Corn Lv. 12"
  },
  {
    "name": "Wheat",
    "seasons": [
      "Summer",
      "Autumn"
    ],
    "growthTime": "1 hour 15 minutes",
    "growthMinutes": 75.0,
    "farmLevel": 12,
    "costPerPlot": 250,
    "yields": [
      "Grains"
    ],
    "requires": null
  },
  {
    "name": "Rye",
    "seasons": [
      "Spring",
      "Winter"
    ],
    "growthTime": "1 hour 45 minutes",
    "growthMinutes": 105.0,
    "farmLevel": 23,
    "costPerPlot": 725,
    "yields": [
      "Grains"
    ],
    "requires": "Wheat Lv. 15"
  },
  {
    "name": "Barley",
    "seasons": [
      "Spring",
      "Summer",
      "Autumn"
    ],
    "growthTime": "2 hours",
    "growthMinutes": 120.0,
    "farmLevel": 33,
    "costPerPlot": 1300,
    "yields": [
      "Grains"
    ],
    "requires": "Wheat Lv. 25; Rye Lv. 15"
  },
  {
    "name": "Arborio Rice",
    "seasons": [
      "Winter"
    ],
    "growthTime": "3 hours 30 minutes",
    "growthMinutes": 210.0,
    "farmLevel": 90,
    "costPerPlot": 7250,
    "yields": [
      "Grains"
    ],
    "requires": null
  },
  {
    "name": "Basmati Rice",
    "seasons": [
      "Autumn",
      "Winter"
    ],
    "growthTime": "5 hours",
    "growthMinutes": 300.0,
    "farmLevel": 122,
    "costPerPlot": 13100,
    "yields": [
      "Grains"
    ],
    "requires": "Arborio Rice Lv. 35"
  },
  {
    "name": "Black Japonica Rice",
    "seasons": [
      "Summer",
      "Winter"
    ],
    "growthTime": "4 hours 30 minutes",
    "growthMinutes": 270.0,
    "farmLevel": 148,
    "costPerPlot": 17000,
    "yields": [
      "Grains"
    ],
    "requires": "Arborio Rice Lv. 50; Basmati Rice Lv. 35"
  },
  {
    "name": "Red Aromatic Rice",
    "seasons": [
      "Spring",
      "Winter"
    ],
    "growthTime": "4 hours",
    "growthMinutes": 240.0,
    "farmLevel": 169,
    "costPerPlot": 20000,
    "yields": [
      "Grains"
    ],
    "requires": "Arborio Rice Lv. 60; Basmati Rice Lv. 50; Black Japonica Rice Lv. 35"
  },
  {
    "name": "Carrot",
    "seasons": [
      "Spring",
      "Autumn",
      "Winter"
    ],
    "growthTime": "15 minutes",
    "growthMinutes": 15.0,
    "farmLevel": 1,
    "costPerPlot": 30,
    "yields": [
      "Vegetables"
    ],
    "requires": null
  },
  {
    "name": "Cosmic Purple Carrot",
    "seasons": [
      "Autumn"
    ],
    "growthTime": "25 minutes",
    "growthMinutes": 25.0,
    "farmLevel": 16,
    "costPerPlot": 265,
    "yields": [
      "Vegetables"
    ],
    "requires": "Carrot Lv. 15"
  },
  {
    "name": "Kyoto Carrot",
    "seasons": [
      "Summer"
    ],
    "growthTime": "20 minutes",
    "growthMinutes": 20.0,
    "farmLevel": 27,
    "costPerPlot": 520,
    "yields": [
      "Vegetables"
    ],
    "requires": "Carrot Lv. 25; Cosmic Purple Carrot Lv. 10"
  },
  {
    "name": "Lobbericher Carrot",
    "seasons": [
      "Spring"
    ],
    "growthTime": "15 minutes",
    "growthMinutes": 15.0,
    "farmLevel": 40,
    "costPerPlot": 845,
    "yields": [
      "Vegetables"
    ],
    "requires": "Carrot Lv. 35; Cosmic Purple Carrot Lv. 20; Kyoto Carrot Lv. 10"
  },
  {
    "name": "Lunar White Carrot",
    "seasons": [
      "Winter"
    ],
    "growthTime": "20 minutes",
    "growthMinutes": 20.0,
    "farmLevel": 79,
    "costPerPlot": 2615,
    "yields": [
      "Vegetables"
    ],
    "requires": "Cosmic Purple Carrot Lv. 50; Kyoto Carrot Lv. 25; Lobbericher Carrot Lv. 15"
  },
  {
    "name": "Beet",
    "seasons": [
      "Summer"
    ],
    "growthTime": "20 minutes",
    "growthMinutes": 20.0,
    "farmLevel": 2,
    "costPerPlot": 30,
    "yields": [
      "Vegetables"
    ],
    "requires": null
  },
  {
    "name": "Golden Beet",
    "seasons": [
      "Summer"
    ],
    "growthTime": "5 hours 20 minutes",
    "growthMinutes": 320.0,
    "farmLevel": 18,
    "costPerPlot": 750,
    "yields": [
      "Vegetables"
    ],
    "requires": "Beet Lv. 10"
  },
  {
    "name": "Turnip",
    "seasons": [
      "Winter"
    ],
    "growthTime": "6 hours 30 minutes",
    "growthMinutes": 390.0,
    "farmLevel": 38,
    "costPerPlot": 2425,
    "yields": [
      "Vegetables"
    ],
    "requires": "Beet Lv. 20; Golden Beet Lv. 10"
  },
  {
    "name": "Potato",
    "seasons": [
      "Spring",
      "Summer",
      "Autumn",
      "Winter"
    ],
    "growthTime": "40 minutes",
    "growthMinutes": 40.0,
    "farmLevel": 3,
    "costPerPlot": 40,
    "yields": [
      "Vegetables"
    ],
    "requires": null
  },
  {
    "name": "Carolina Potato",
    "seasons": [
      "Spring",
      "Summer",
      "Autumn",
      "Winter"
    ],
    "growthTime": "40 minutes",
    "growthMinutes": 40.0,
    "farmLevel": 17,
    "costPerPlot": 340,
    "yields": [
      "Vegetables"
    ],
    "requires": "Potato Lv. 10"
  },
  {
    "name": "Vitelotte Potato",
    "seasons": [
      "Summer",
      "Autumn"
    ],
    "growthTime": "45 minutes",
    "growthMinutes": 45.0,
    "farmLevel": 22,
    "costPerPlot": 510,
    "yields": [
      "Vegetables"
    ],
    "requires": "Potato Lv. 15"
  },
  {
    "name": "Zucchini",
    "seasons": [
      "Spring",
      "Winter"
    ],
    "growthTime": "15 minutes",
    "growthMinutes": 15.0,
    "farmLevel": 4,
    "costPerPlot": 40,
    "yields": [
      "Vegetables"
    ],
    "requires": null
  },
  {
    "name": "Lodge Zucchini",
    "seasons": [
      "Summer",
      "Autumn"
    ],
    "growthTime": "18 minutes",
    "growthMinutes": 18.0,
    "farmLevel": 25,
    "costPerPlot": 450,
    "yields": [
      "Vegetables"
    ],
    "requires": "Zucchini Lv. 20"
  },
  {
    "name": "Cucumber",
    "seasons": [
      "Winter"
    ],
    "growthTime": "2 hours",
    "growthMinutes": 120.0,
    "farmLevel": 30,
    "costPerPlot": 1130,
    "yields": [
      "Vegetables"
    ],
    "requires": null
  },
  {
    "name": "Pumpkin",
    "seasons": [
      "Summer",
      "Autumn"
    ],
    "growthTime": "1 day",
    "growthMinutes": 1440.0,
    "farmLevel": 15,
    "costPerPlot": 950,
    "yields": [
      "Vegetables"
    ],
    "requires": null
  },
  {
    "name": "Acorn Pumpkin",
    "seasons": [
      "Spring",
      "Summer",
      "Autumn",
      "Winter"
    ],
    "growthTime": "1 day 12 hours",
    "growthMinutes": 2160.0,
    "farmLevel": 29,
    "costPerPlot": 2950,
    "yields": [
      "Vegetables"
    ],
    "requires": "Pumpkin Lv. 10"
  },
  {
    "name": "Baby Boo Pumpkin",
    "seasons": [
      "Spring",
      "Winter"
    ],
    "growthTime": "2 days",
    "growthMinutes": 2880.0,
    "farmLevel": 50,
    "costPerPlot": 7400,
    "yields": [
      "Vegetables"
    ],
    "requires": "Pumpkin Lv. 20; Acorn Pumpkin Lv. 10"
  },
  {
    "name": "Eggplant",
    "seasons": [
      "Spring",
      "Summer",
      "Autumn",
      "Winter"
    ],
    "growthTime": "12 hours",
    "growthMinutes": 720.0,
    "farmLevel": 18,
    "costPerPlot": 1000,
    "yields": [
      "Vegetables"
    ],
    "requires": null
  },
  {
    "name": "Chinese Eggplant",
    "seasons": [
      "Autumn"
    ],
    "growthTime": "13 hours",
    "growthMinutes": 780.0,
    "farmLevel": 26,
    "costPerPlot": 1750,
    "yields": [
      "Vegetables"
    ],
    "requires": "Eggplant Lv. 10"
  },
  {
    "name": "Albino Eggplant",
    "seasons": [
      "Summer",
      "Winter"
    ],
    "growthTime": "14 hours",
    "growthMinutes": 840.0,
    "farmLevel": 37,
    "costPerPlot": 3000,
    "yields": [
      "Vegetables"
    ],
    "requires": "Chinese Eggplant Lv. 15; Albino Eggplant Lv. 10"
  },
  {
    "name": "Jersey Asparagus",
    "seasons": [
      "Spring",
      "Summer",
      "Autumn",
      "Winter"
    ],
    "growthTime": "2 hours",
    "growthMinutes": 120.0,
    "farmLevel": 115,
    "costPerPlot": 8700,
    "yields": [
      "Vegetables"
    ],
    "requires": null
  },
  {
    "name": "Purple Sweet Asparagus",
    "seasons": [
      "Spring"
    ],
    "growthTime": "2 hours 30 minutes",
    "growthMinutes": 150.0,
    "farmLevel": 138,
    "costPerPlot": 12450,
    "yields": [
      "Vegetables"
    ],
    "requires": "Jersey Asparagus Lv. 20"
  },
  {
    "name": "Mary Washington Asparagus",
    "seasons": [
      "Summer"
    ],
    "growthTime": "3 hours",
    "growthMinutes": 180.0,
    "farmLevel": 161,
    "costPerPlot": 16800,
    "yields": [
      "Vegetables"
    ],
    "requires": "Jersey Asparagus Lv. 40; Purple Sweet Asparagus Lv. 20"
  },
  {
    "name": "Lentil",
    "seasons": [
      "Spring",
      "Summer"
    ],
    "growthTime": "2 hours",
    "growthMinutes": 120.0,
    "farmLevel": 11,
    "costPerPlot": 270,
    "yields": [
      "Legumes"
    ],
    "requires": null
  },
  {
    "name": "Chickpea",
    "seasons": [
      "Autumn",
      "Winter"
    ],
    "growthTime": "3 hours",
    "growthMinutes": 180.0,
    "farmLevel": 21,
    "costPerPlot": 775,
    "yields": [
      "Legumes"
    ],
    "requires": "Lentil Lv. 10"
  },
  {
    "name": "White Garlic",
    "seasons": [
      "Summer"
    ],
    "growthTime": "4 hours",
    "growthMinutes": 240.0,
    "farmLevel": 57,
    "costPerPlot": 3775,
    "yields": [
      "Legumes"
    ],
    "requires": null
  },
  {
    "name": "Red Garlic",
    "seasons": [
      "Spring"
    ],
    "growthTime": "4 hours",
    "growthMinutes": 240.0,
    "farmLevel": 75,
    "costPerPlot": 5750,
    "yields": [
      "Legumes"
    ],
    "requires": "White Garlic Lv. 25"
  },
  {
    "name": "Black Garlic",
    "seasons": [
      "Autumn"
    ],
    "growthTime": "4 hours",
    "growthMinutes": 240.0,
    "farmLevel": 93,
    "costPerPlot": 8000,
    "yields": [
      "Legumes"
    ],
    "requires": "White Garlic Lv. 45; Red Garlic Lv. 25"
  },
  {
    "name": "Purple Garlic",
    "seasons": [
      "Winter"
    ],
    "growthTime": "4 hours",
    "growthMinutes": 240.0,
    "farmLevel": 111,
    "costPerPlot": 10475,
    "yields": [
      "Legumes"
    ],
    "requires": "White Garlic Lv. 65; Red Garlic Lv. 45; Black Garlic Lv. 25"
  },
  {
    "name": "French Bean",
    "seasons": [
      "Spring",
      "Winter"
    ],
    "growthTime": "40 minutes",
    "growthMinutes": 40.0,
    "farmLevel": 99,
    "costPerPlot": 4700,
    "yields": [
      "Legumes"
    ],
    "requires": null
  },
  {
    "name": "Soy Bean",
    "seasons": [
      "Spring",
      "Summer"
    ],
    "growthTime": "45 minutes",
    "growthMinutes": 45.0,
    "farmLevel": 113,
    "costPerPlot": 6000,
    "yields": [
      "Legumes"
    ],
    "requires": "French Bean Lv. 20"
  },
  {
    "name": "Hyacinth Bean",
    "seasons": [
      "Summer",
      "Autumn"
    ],
    "growthTime": "35 minutes",
    "growthMinutes": 35.0,
    "farmLevel": 128,
    "costPerPlot": 6650,
    "yields": [
      "Legumes"
    ],
    "requires": "French Bean Lv. 40; Soy Bean Lv. 20"
  },
  {
    "name": "Broad Bean",
    "seasons": [
      "Autumn",
      "Winter"
    ],
    "growthTime": "30 minutes",
    "growthMinutes": 30.0,
    "farmLevel": 155,
    "costPerPlot": 8450,
    "yields": [
      "Legumes"
    ],
    "requires": "French Bean Lv. 50; Soy Bean Lv. 40"
  },
  {
    "name": "Yellow Onion",
    "seasons": [
      "Summer",
      "Autumn"
    ],
    "growthTime": "5 hours",
    "growthMinutes": 300.0,
    "farmLevel": 47,
    "costPerPlot": 3050,
    "yields": [
      "Legumes"
    ],
    "requires": null
  },
  {
    "name": "Sweet Onion",
    "seasons": [
      "Spring",
      "Autumn"
    ],
    "growthTime": "5 hours",
    "growthMinutes": 300.0,
    "farmLevel": 62,
    "costPerPlot": 4650,
    "yields": [
      "Legumes"
    ],
    "requires": "Yellow Onion Lv. 25"
  },
  {
    "name": "Shallot",
    "seasons": [
      "Autumn"
    ],
    "growthTime": "5 hours",
    "growthMinutes": 300.0,
    "farmLevel": 104,
    "costPerPlot": 10250,
    "yields": [
      "Legumes"
    ],
    "requires": "Yellow Onion Lv. 50; Sweet Onion Lv. 25"
  },
  {
    "name": "White Onion",
    "seasons": [
      "Autumn",
      "Winter"
    ],
    "growthTime": "5 hours",
    "growthMinutes": 300.0,
    "farmLevel": 141,
    "costPerPlot": 16350,
    "yields": [
      "Legumes"
    ],
    "requires": "Yellow Onion Lv. 75; Sweet Onion Lv. 50; Shallot Lv. 25"
  },
  {
    "name": "Red Onion",
    "seasons": [
      "Spring",
      "Summer",
      "Autumn",
      "Winter"
    ],
    "growthTime": "5 hours",
    "growthMinutes": 300.0,
    "farmLevel": 162,
    "costPerPlot": 20250,
    "yields": [
      "Legumes"
    ],
    "requires": "Sweet Onion Lv. 75; Shallot Lv. 50; White Onion Lv. 25"
  },
  {
    "name": "Tomato",
    "seasons": [
      "Spring",
      "Autumn"
    ],
    "growthTime": "1 hour",
    "growthMinutes": 60.0,
    "farmLevel": 7,
    "costPerPlot": 120,
    "yields": [
      "Tomatoes"
    ],
    "requires": null
  },
  {
    "name": "Honeycomb Tomato",
    "seasons": [
      "Summer"
    ],
    "growthTime": "1 hour 30 minutes",
    "growthMinutes": 90.0,
    "farmLevel": 19,
    "costPerPlot": 525,
    "yields": [
      "Tomatoes"
    ],
    "requires": "Tomato Lv. 15"
  },
  {
    "name": "Cherokee Tomato",
    "seasons": [
      "Winter"
    ],
    "growthTime": "1 hour 40 minutes",
    "growthMinutes": 100.0,
    "farmLevel": 41,
    "costPerPlot": 1700,
    "yields": [
      "Tomatoes"
    ],
    "requires": "Tomato Lv. 30; Honeycomb Tomato Lv. 15"
  },
  {
    "name": "Beefsteak Tomato",
    "seasons": [
      "Summer",
      "Winter"
    ],
    "growthTime": "1 hour 50 minutes",
    "growthMinutes": 110.0,
    "farmLevel": 21,
    "costPerPlot": 650,
    "yields": [
      "Tomatoes"
    ],
    "requires": "Tomato Lv. 10"
  },
  {
    "name": "Black Beefsteak Tomato",
    "seasons": [
      "Spring",
      "Winter"
    ],
    "growthTime": "2 hours 10 minutes",
    "growthMinutes": 130.0,
    "farmLevel": 36,
    "costPerPlot": 1525,
    "yields": [
      "Tomatoes"
    ],
    "requires": "Beefsteak Tomato Lv. 12"
  },
  {
    "name": "Yellow Beefsteak Tomato",
    "seasons": [
      "Summer",
      "Autumn"
    ],
    "growthTime": "2 hours 30 minutes",
    "growthMinutes": 150.0,
    "farmLevel": 43,
    "costPerPlot": 2100,
    "yields": [
      "Tomatoes"
    ],
    "requires": "Beefsteak Tomato Lv. 18; Black Beefsteak Tomato Lv. 12"
  },
  {
    "name": "Cherry Tomato",
    "seasons": [
      "Spring",
      "Summer",
      "Autumn",
      "Winter"
    ],
    "growthTime": "1 hour",
    "growthMinutes": 60.0,
    "farmLevel": 31,
    "costPerPlot": 935,
    "yields": [
      "Tomatoes"
    ],
    "requires": "Tomato Lv. 15"
  },
  {
    "name": "Yellow Cherry Tomato",
    "seasons": [
      "Spring",
      "Summer"
    ],
    "growthTime": "1 hour 15 minutes",
    "growthMinutes": 75.0,
    "farmLevel": 44,
    "costPerPlot": 1700,
    "yields": [
      "Tomatoes"
    ],
    "requires": "Cherry Tomato Lv. 12"
  },
  {
    "name": "Black Cherry Tomato",
    "seasons": [
      "Spring",
      "Summer",
      "Autumn",
      "Winter"
    ],
    "growthTime": "1 hour 20 minutes",
    "growthMinutes": 80.0,
    "farmLevel": 60,
    "costPerPlot": 2800,
    "yields": [
      "Tomatoes"
    ],
    "requires": "Cherry Tomato Lv. 20; Yellow Cherry Tomato Lv. 12"
  },
  {
    "name": "Red Pepper",
    "seasons": [
      "Spring",
      "Summer"
    ],
    "growthTime": "24 minutes",
    "growthMinutes": 24.0,
    "farmLevel": 5,
    "costPerPlot": 60,
    "yields": [
      "Peppers"
    ],
    "requires": null
  },
  {
    "name": "Yellow Pepper",
    "seasons": [
      "Spring",
      "Autumn"
    ],
    "growthTime": "2 hours",
    "growthMinutes": 120.0,
    "farmLevel": 24,
    "costPerPlot": 815,
    "yields": [
      "Peppers"
    ],
    "requires": "Red Pepper Lv. 12"
  },
  {
    "name": "Green Pepper",
    "seasons": [
      "Autumn",
      "Winter"
    ],
    "growthTime": "1 hour 15 minutes",
    "growthMinutes": 75.0,
    "farmLevel": 39,
    "costPerPlot": 1425,
    "yields": [
      "Peppers"
    ],
    "requires": "Red Pepper Lv. 20; Yellow Pepper Lv. 10"
  },
  {
    "name": "Spanish Peanut",
    "seasons": [
      "Summer",
      "Winter"
    ],
    "growthTime": "45 minutes",
    "growthMinutes": 45.0,
    "farmLevel": 8,
    "costPerPlot": 125,
    "yields": [
      "Nuts"
    ],
    "requires": null
  },
  {
    "name": "Virginia Peanut",
    "seasons": [
      "Summer",
      "Autumn",
      "Winter"
    ],
    "growthTime": "45 minutes",
    "growthMinutes": 45.0,
    "farmLevel": 150,
    "costPerPlot": 9250,
    "yields": [
      "Nuts"
    ],
    "requires": "Spanish Peanut Lv. 80"
  },
  {
    "name": "Melon",
    "seasons": [
      "Autumn",
      "Winter"
    ],
    "growthTime": "1 hour 30 minutes",
    "growthMinutes": 90.0,
    "farmLevel": 10,
    "costPerPlot": 215,
    "yields": [
      "Melons"
    ],
    "requires": null
  },
  {
    "name": "Watermelon",
    "seasons": [
      "Spring",
      "Summer",
      "Autumn",
      "Winter"
    ],
    "growthTime": "3 hours",
    "growthMinutes": 180.0,
    "farmLevel": 20,
    "costPerPlot": 720,
    "yields": [
      "Melons"
    ],
    "requires": null
  },
  {
    "name": "Canary Melon",
    "seasons": [
      "Spring",
      "Summer"
    ],
    "growthTime": "20 minutes",
    "growthMinutes": 20.0,
    "farmLevel": 36,
    "costPerPlot": 800,
    "yields": [
      "Melons"
    ],
    "requires": "Melon Lv. 10"
  },
  {
    "name": "Concord Grape",
    "seasons": [
      "Summer"
    ],
    "growthTime": "6 hours",
    "growthMinutes": 360.0,
    "farmLevel": 25,
    "costPerPlot": 1250,
    "yields": [
      "Grapes"
    ],
    "requires": null
  },
  {
    "name": "Thompson Grape",
    "seasons": [
      "Spring"
    ],
    "growthTime": "6 hours 40 minutes",
    "growthMinutes": 400.0,
    "farmLevel": 34,
    "costPerPlot": 2050,
    "yields": [
      "Grapes"
    ],
    "requires": "Concord Grape Lv. 10"
  },
  {
    "name": "Cabernet Grape",
    "seasons": [
      "Winter"
    ],
    "growthTime": "7 hours",
    "growthMinutes": 420.0,
    "farmLevel": 43,
    "costPerPlot": 3000,
    "yields": [
      "Grapes"
    ],
    "requires": "Concord Grape Lv. 20; Thompson Grape Lv. 10"
  },
  {
    "name": "Crimson Grape",
    "seasons": [
      "Autumn"
    ],
    "growthTime": "7 hours 40 minutes",
    "growthMinutes": 460.0,
    "farmLevel": 52,
    "costPerPlot": 4150,
    "yields": [
      "Grapes"
    ],
    "requires": "Concord Grape Lv. 30; Thompson Grape Lv. 20; Cabernet Grape Lv. 10"
  },
  {
    "name": "Strawberry",
    "seasons": [
      "Spring"
    ],
    "growthTime": "10 hours",
    "growthMinutes": 600.0,
    "farmLevel": 38,
    "costPerPlot": 2800,
    "yields": [
      "Berries"
    ],
    "requires": null
  },
  {
    "name": "Pineberry",
    "seasons": [
      "Winter"
    ],
    "growthTime": "11 hours",
    "growthMinutes": 660.0,
    "farmLevel": 64,
    "costPerPlot": 6425,
    "yields": [
      "Berries"
    ],
    "requires": "Strawberry Lv. 20"
  },
  {
    "name": "Black Peppercorn",
    "seasons": [
      "Spring",
      "Summer",
      "Autumn"
    ],
    "growthTime": "12 hours",
    "growthMinutes": 720.0,
    "farmLevel": 80,
    "costPerPlot": 9300,
    "yields": [
      "Spices"
    ],
    "requires": null
  },
  {
    "name": "Green Peppercorn",
    "seasons": [
      "Summer",
      "Autumn",
      "Winter"
    ],
    "growthTime": "16 hours",
    "growthMinutes": 960.0,
    "farmLevel": 96,
    "costPerPlot": 13600,
    "yields": [
      "Spices"
    ],
    "requires": "Black Peppercorn Lv. 20"
  },
  {
    "name": "Pink Peppercorn",
    "seasons": [
      "Spring",
      "Summer",
      "Winter"
    ],
    "growthTime": "20 hours",
    "growthMinutes": 1200.0,
    "farmLevel": 117,
    "costPerPlot": 20000,
    "yields": [
      "Spices"
    ],
    "requires": "Black Peppercorn Lv. 40; Green Peppercorn Lv. 20"
  },
  {
    "name": "White Peppercorn",
    "seasons": [
      "Spring",
      "Autumn",
      "Winter"
    ],
    "growthTime": "18 hours",
    "growthMinutes": 1080.0,
    "farmLevel": 135,
    "costPerPlot": 24000,
    "yields": [
      "Spices"
    ],
    "requires": "Black Peppercorn Lv. 60; Green Peppercorn Lv. 40; Pink Peppercorn Lv. 20"
  },
  {
    "name": "Gold Pineapple",
    "seasons": [
      "Summer"
    ],
    "growthTime": "6 hours",
    "growthMinutes": 360.0,
    "farmLevel": 86,
    "costPerPlot": 8150,
    "yields": [
      "Tropicals"
    ],
    "requires": null
  },
  {
    "name": "Mauritius Pineapple",
    "seasons": [
      "Autumn"
    ],
    "growthTime": "8 hours",
    "growthMinutes": 480.0,
    "farmLevel": 106,
    "costPerPlot": 12500,
    "yields": [
      "Tropicals"
    ],
    "requires": "Gold Pineapple Lv. 20"
  },
  {
    "name": "Red Pineapple",
    "seasons": [
      "Spring"
    ],
    "growthTime": "10 hours",
    "growthMinutes": 600.0,
    "farmLevel": 132,
    "costPerPlot": 18850,
    "yields": [
      "Tropicals"
    ],
    "requires": "Gold Pineapple Lv. 40; Mauritius Pineapple Lv. 20"
  },
  {
    "name": "Cantaloupe Melon",
    "seasons": [
      "Spring",
      "Summer"
    ],
    "growthTime": "2 hours",
    "growthMinutes": 120.0,
    "farmLevel": 7,
    "costPerPlot": 500,
    "yields": [
      "Melons"
    ],
    "requires": "Dazzling Hayride event"
  },
  {
    "name": "Love Balloons",
    "seasons": [
      "Spring",
      "Summer",
      "Autumn",
      "Winter"
    ],
    "growthTime": "1 hour",
    "growthMinutes": 60.0,
    "farmLevel": null,
    "costPerPlot": 350,
    "yields": [
      "Diamonds"
    ],
    "requires": "Passionate Tillage event"
  },
  {
    "name": "Romantic Balloons",
    "seasons": [
      "Winter"
    ],
    "growthTime": "5 hours",
    "growthMinutes": 300.0,
    "farmLevel": 17,
    "costPerPlot": 675,
    "yields": [],
    "requires": "22 Passionate Tillage Stars"
  },
  {
    "name": "Golden Coins",
    "seasons": [
      "Spring",
      "Summer",
      "Autumn",
      "Winter"
    ],
    "growthTime": "1 hour 15 minutes",
    "growthMinutes": 75.0,
    "farmLevel": null,
    "costPerPlot": 350,
    "yields": [
      "Diamonds",
      "Confetti"
    ],
    "requires": "Clover Parade event"
  },
  {
    "name": "Lucky Coins",
    "seasons": [
      "Spring"
    ],
    "growthTime": "9 hours",
    "growthMinutes": 540.0,
    "farmLevel": 12,
    "costPerPlot": 500,
    "yields": [
      "Puzzle Pieces"
    ],
    "requires": "44 Clover Parade Stars"
  },
  {
    "name": "Painted Eggs",
    "seasons": [
      "Spring",
      "Summer",
      "Autumn",
      "Winter"
    ],
    "growthTime": "2 hours",
    "growthMinutes": 120.0,
    "farmLevel": null,
    "costPerPlot": 400,
    "yields": [
      "Diamonds",
      "Eggs"
    ],
    "requires": "Bunny Bonanza event"
  },
  {
    "name": "Gilded Eggs",
    "seasons": [
      "Spring"
    ],
    "growthTime": "6 hours",
    "growthMinutes": 360.0,
    "farmLevel": 22,
    "costPerPlot": 1050,
    "yields": [],
    "requires": "30 Bunny Bonanza Stars"
  },
  {
    "name": "Spring Dango",
    "seasons": [
      "Spring",
      "Summer",
      "Autumn",
      "Winter"
    ],
    "growthTime": "2 hours 30 minutes",
    "growthMinutes": 150.0,
    "farmLevel": null,
    "costPerPlot": 450,
    "yields": [
      "Diamonds",
      "Confetti"
    ],
    "requires": "Sprout Spectacle event"
  },
  {
    "name": "Strawberry Dango",
    "seasons": [
      "Spring"
    ],
    "growthTime": "4 hours",
    "growthMinutes": 240.0,
    "farmLevel": 28,
    "costPerPlot": 1300,
    "yields": [
      "Puzzle Pieces"
    ],
    "requires": "55 Sprout Spectacle Stars"
  },
  {
    "name": "Strawberry Cake Slices",
    "seasons": [
      "Spring",
      "Summer",
      "Autumn",
      "Winter"
    ],
    "growthTime": "3 hours",
    "growthMinutes": 180.0,
    "farmLevel": null,
    "costPerPlot": 500,
    "yields": [
      "Diamonds",
      "Confetti"
    ],
    "requires": "The Great Farmiversary event"
  },
  {
    "name": "Chocolate Cake Slices",
    "seasons": [
      "Spring"
    ],
    "growthTime": "3 hours 30 minutes",
    "growthMinutes": 210.0,
    "farmLevel": 32,
    "costPerPlot": 1710,
    "yields": [
      "Puzzle Pieces"
    ],
    "requires": "50 The Great Farmiversary Stars"
  },
  {
    "name": "Dazzling Sparkler",
    "seasons": [
      "Spring",
      "Summer",
      "Autumn",
      "Winter"
    ],
    "growthTime": "1 hour 30 minutes",
    "growthMinutes": 90.0,
    "farmLevel": null,
    "costPerPlot": 350,
    "yields": [
      "Diamonds"
    ],
    "requires": "Dazzling Hayride event"
  },
  {
    "name": "Shimmering Sparkler",
    "seasons": [
      "Summer"
    ],
    "growthTime": "8 hours",
    "growthMinutes": 480.0,
    "farmLevel": 24,
    "costPerPlot": 1315,
    "yields": [],
    "requires": "28 Dazzling Hayride Stars"
  },
  {
    "name": "Kitty Tinkerbells",
    "seasons": [
      "Spring",
      "Summer",
      "Autumn",
      "Winter"
    ],
    "growthTime": "2 hours",
    "growthMinutes": 120.0,
    "farmLevel": null,
    "costPerPlot": null,
    "yields": [
      "Diamonds"
    ],
    "requires": "Fluffy Festival event"
  },
  {
    "name": "Cat Tinkerbells",
    "seasons": [
      "Spring",
      "Summer",
      "Autumn"
    ],
    "growthTime": "1 hour",
    "growthMinutes": 60.0,
    "farmLevel": 35,
    "costPerPlot": 1120,
    "yields": [],
    "requires": "36 Fluffy Festival Stars"
  },
  {
    "name": "Spooky Pumpkin",
    "seasons": [
      "Spring",
      "Summer",
      "Autumn",
      "Winter"
    ],
    "growthTime": "4 hours",
    "growthMinutes": 240.0,
    "farmLevel": null,
    "costPerPlot": 1000,
    "yields": [
      "Diamonds",
      "Vegetables"
    ],
    "requires": "Spooky Harvest event"
  },
  {
    "name": "Creepy Pumpkin",
    "seasons": [
      "Autumn"
    ],
    "growthTime": "4 hours",
    "growthMinutes": 240.0,
    "farmLevel": 15,
    "costPerPlot": 520,
    "yields": [
      "Vegetables"
    ],
    "requires": "30 Spooky Harvest Stars"
  },
  {
    "name": "Surprising Gift",
    "seasons": [
      "Spring",
      "Summer",
      "Autumn",
      "Winter"
    ],
    "growthTime": "3 hours",
    "growthMinutes": 180.0,
    "farmLevel": null,
    "costPerPlot": null,
    "yields": [
      "Diamonds"
    ],
    "requires": "Winter Wonder event"
  },
  {
    "name": "Delightful Gift",
    "seasons": [
      "Winter"
    ],
    "growthTime": "10 hours",
    "growthMinutes": 600.0,
    "farmLevel": 20,
    "costPerPlot": 1100,
    "yields": [],
    "requires": "36 Winter Wonder Stars"
  }
];

if (typeof module !== "undefined") {
  module.exports = CROPS;
}
