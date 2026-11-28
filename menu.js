/* ==========================================================
   MIRCHI MENU DATA  (typed from the printed menu photos)

   How to read it:
   ["Dish name", "veg" or "nonveg", price]
   ["Dish name", "veg", halfPrice, fullPrice]          <- dish with half and full plate
   ["Dish name", "veg", price, null, "check"]          <- price must be confirmed with the owner
   ["Dish name", "veg", halfPrice, fullPrice, "check"] <- same, for half/full dishes
   ["Dish name", "veg", "MRP"]                         <- no fixed price, shown as MRP

   To change a price, edit the number here and save. Nothing else needs to change.
   ========================================================== */
var MENU = [

  { id: "starters", name: "Starters", hindi: "स्टार्टर", groups: [
    { title: "Veg starters", items: [
      ["Kaju Fry", "veg", 299],
      ["Veg Pakora", "veg", 130],
      ["Paneer Pakora", "veg", 220],
      ["Mushroom Chilly Dry", "veg", 130, 249],
      ["Veg Manchurian Dry", "veg", 100, 180],
      ["Paneer Chilly Dry", "veg", 130, 249],
      ["Finger Chips", "veg", 160],
      ["French Fries", "veg", 135],
      ["Peri-Peri Fries", "veg", 155]
    ]},
    { title: "Non-veg starters", items: [
      ["Chicken Pakora (Bone)", "nonveg", 220],
      ["Chicken Pakora (Boneless)", "nonveg", 250],
      ["Chicken Tikka", "nonveg", 350],
      ["Egg Pakora (4 eggs)", "nonveg", 149],
      ["Omelette + Bread", "nonveg", 99]
    ]}
  ]},

  { id: "chinese", name: "Chinese", hindi: "चाइनीज़", groups: [
    { title: "Chinese veg", items: [
      ["Paneer Lollypop", "veg", 249],
      ["Veg Manchurian", "veg", 180],
      ["Paneer Manchurian", "veg", 249],
      ["Paneer 65", "veg", 250],
      ["Paneer Mangolian", "veg", 250],
      ["Veg Mangolian", "veg", 199],
      ["Mushroom Chilly", "veg", 249],
      ["Babycorn Chilly", "veg", 249],
      ["Paneer Chilly", "veg", 249]
    ]},
    { title: "Chinese non-veg", items: [
      ["Chicken Lollypop", "nonveg", 299],
      ["Chicken Chilly (Bone, 12 pc)", "nonveg", 250],
      ["Chicken Chilly (Boneless, 12 pc)", "nonveg", 269],
      ["Chicken Manchurian", "nonveg", 269],
      ["Chicken Mangolian", "nonveg", 299],
      ["Chicken 65", "nonveg", 299],
      ["Chicken Singhapuri", "nonveg", 299],
      ["Chicken Fried Rice", "nonveg", 220]
    ]}
  ]},

  { id: "noodles-soups", name: "Noodles & Soups", hindi: "नूडल्स और सूप", groups: [
    { title: "Noodles", items: [
      ["Veg Chowmein", "veg", 70, 130],
      ["Paneer Chowmein", "veg", 110, 200],
      ["Veg Hakka Noodles", "veg", 179],
      ["Paneer Hakka Noodles", "veg", 220],
      ["Veg Chopsy", "veg", 149],
      ["Paneer Chopsy", "veg", 189],
      ["Chicken Chowmein", "nonveg", 110, 200],
      ["Egg Chowmein", "nonveg", 100, 180],
      ["Chicken Hakka Noodles", "nonveg", 249],
      ["Chicken Chopsy", "nonveg", 199]
    ]},
    { title: "Veg soup", items: [
      ["Veg Soup", "veg", 80],
      ["Veg Hot & Sour Soup", "veg", 99],
      ["Paneer Soup", "veg", 120],
      ["Paneer Hot & Sour Soup", "veg", 120],
      ["Baby Corn Soup", "veg", 140],
      ["Veg Manchow Soup", "veg", 140],
      ["Tomato Soup", "veg", 70],
      ["Mushroom Hot & Sour Soup", "veg", 130]
    ]},
    { title: "Non-veg soup", items: [
      ["Chicken Soup", "nonveg", 99],
      ["Chicken Hot & Sour Soup", "nonveg", 120],
      ["Chicken Manchow Soup", "nonveg", 140],
      ["Chicken Geas Soup", "nonveg", 140, null, "check"]
    ]}
  ]},

  { id: "veg-main", name: "Veg Main Course", hindi: "वेज मेन कोर्स", groups: [
    { title: "Paneer & veg", items: [
      ["Paneer Tikka Masala", "veg", 380],
      ["Mix Veg", "veg", 130, 249],
      ["Paneer Kadhai", "veg", 180, 350, "check"],
      ["Paneer Masala", "veg", 180, 350, "check"],
      ["Paneer B. Masala", "veg", 170, 330],
      ["Paneer Do Pyaza", "veg", 180, 350, "check"],
      ["Paneer Handi", "veg", 350, null, "check"],
      ["Paneer Dehati", "veg", 310],
      ["Paneer Kaleji", "veg", 349],
      ["Sahi Paneer", "veg", 399],
      ["Paneer Punjabi", "veg", 180, 350],
      ["Paneer Lababdar", "veg", 299],
      ["Paneer Rajila", "veg", 349],
      ["Mutter Paneer (Mirchi Special)", "veg", 150, 280, "check"],
      ["Paneer Mushroom", "veg", 180, 350]
    ]},
    { title: "Mushroom", items: [
      ["Mushroom Butter Masala", "veg", 330, null, "check"],
      ["Mushroom Masala", "veg", 350, null, "check"],
      ["Mushroom Pyaza", "veg", 350, null, "check"],
      ["Mushroom Chatpata", "veg", 350],
      ["Mushroom Handi", "veg", 350, null, "check"],
      ["Mushroom Kadhai", "veg", 350, null, "check"]
    ]},
    { title: "Seasonal vegetables", items: [
      ["Aloo Mutter", "veg", 140],
      ["Aloo Gobhi", "veg", 150],
      ["Aloo Dum Banarsi", "veg", 190],
      ["Aloo Bhujia", "veg", 99],
      ["Aloo Jeera", "veg", 120],
      ["Aloo Parwal", "veg", 140]
    ]}
  ]},

  { id: "nonveg-main", name: "Non-Veg Main Course", hindi: "नॉन-वेज मेन कोर्स", groups: [
    { title: "Chicken", items: [
      ["Chicken Curry", "nonveg", 160, 300, "check"],
      ["Chicken Masala", "nonveg", 180, 350, "check"],
      ["Chicken Do Pyaza", "nonveg", 180, 350, "check"],
      ["Chicken Punjabi", "nonveg", 349],
      ["Chicken Dehati", "nonveg", 300, 600],
      ["Murgh Mussalam", "nonveg", 699],
      ["Chicken Garam Masala", "nonveg", 330, null, "check"],
      ["Chicken Kadhai", "nonveg", 330, null, "check"],
      ["Chicken Handi", "nonveg", 330, null, "check"],
      ["Chicken Chatpata (Mirchi Special)", "nonveg", 180, 350]
    ]},
    { title: "Mutton (4 pc)", items: [
      ["Mutton Handi", "nonveg", 400],
      ["Mutton Kadhai", "nonveg", 420],
      ["Mutton Do Pyaza", "nonveg", 420],
      ["Mutton Rogan", "nonveg", 469],
      ["Mutton B. Masala", "nonveg", 449]
    ]}
  ]},

  { id: "dal-egg", name: "Dal & Egg", hindi: "दाल और अंडा", groups: [
    { title: "Dal", items: [
      ["Dal Fry", "veg", 70, 130],
      ["Dal Tadka", "veg", 70, 130],
      ["Dal Punjabi", "veg", 99, 199],
      ["Dal Makhani", "veg", 250],
      ["Dal Mugalai", "veg", 170],
      ["Dal Plain", "veg", 90]
    ]},
    { title: "Egg", items: [
      ["Boiled Egg (4 pc)", "nonveg", 80],
      ["Egg Curry (2 pc)", "nonveg", 100],
      ["Egg Curry (4 pc)", "nonveg", 180],
      ["Egg Masala (2 pc)", "nonveg", 110],
      ["Egg Masala (4 pc)", "nonveg", 200],
      ["Omelette Curry (2 eggs)", "nonveg", 140],
      ["Omelette", "nonveg", 60],
      ["Egg Do Pyaza (4 pc)", "nonveg", 220]
    ]}
  ]},

  { id: "breads", name: "Breads", hindi: "रोटी · नान", groups: [
    { title: "Breads", items: [
      ["Tandoori Roti", "veg", 15, null, "check"],
      ["Tandoori Butter Roti", "veg", 20, null, "check"],
      ["Plain Naan", "veg", 35, null, "check"],
      ["Lachha Paratha", "veg", 45, null, "check"],
      ["Paneer Stuffed", "veg", 80, null, "check"],
      ["Garlic Naan", "veg", 70, null, "check"],
      ["Veg Stuffed", "veg", 70, null, "check"],
      ["Veg Kulcha", "veg", 69, null, "check"],
      ["Kashmiri Naan", "veg", 99, null, "check"],
      ["Missi Roti", "veg", 69, null, "check"],
      ["Butter Naan", "veg", 40, null, "check"]
    ]},
    { title: "Papad", items: [
      ["Dry Papad", "veg", 20],
      ["Fry Papad", "veg", 25],
      ["Masala Papad", "veg", 59]
    ]}
  ]},

  { id: "rice-biryani", name: "Rice & Biryani", hindi: "चावल और बिरयानी", groups: [
    { title: "Rice", items: [
      ["Veg Fried Rice", "veg", 179],
      ["Plain Rice", "veg", 90],
      ["Jeera Rice", "veg", 130],
      ["Paneer Fried Rice", "veg", 199],
      ["Veg Pulao", "veg", 170],
      ["Kaju Pulao", "veg", 249],
      ["Pea Pulao", "veg", 180]
    ]},
    { title: "Veg biryani", items: [
      ["Veg Biryani", "veg", 180],
      ["Paneer Biryani", "veg", 190],
      ["Veg Hyderabadi Biryani", "veg", 200]
    ]},
    { title: "Non-veg biryani", items: [
      ["Chicken Biryani", "nonveg", 230, null, "check"],
      ["Egg Biryani", "nonveg", 180, null, "check"],
      ["Chicken Hyderabadi Biryani", "nonveg", 260, null, "check"],
      ["Leg Biryani", "nonveg", 300, null, "check"],
      ["Chicken Mushroom Biryani", "nonveg", 350, null, "check"],
      ["Chicken Dum Biryani", "nonveg", 250, null, "check"],
      ["Chicken Mirchi S. Biryani", "nonveg", 300, null, "check"]
    ]}
  ]},

  { id: "kabab-rolls", name: "Kabab & Rolls", hindi: "कबाब और रोल", groups: [
    { title: "Chicken kabab", items: [
      ["Chicken Tandoori", "nonveg", 399],
      ["Chicken Leg Kabab", "nonveg", 289],
      ["Chicken Reshmi Kabab", "nonveg", 299],
      ["Chicken Seekh Kabab", "nonveg", 299],
      ["Ajwain Tikka (Chicken)", "nonveg", 299]
    ]},
    { title: "Veg kabab", items: [
      ["Veg Seekh Kabab", "veg", 299],
      ["Goli Kabab", "veg", 269, null, "check"],
      ["Malai Tikka", "veg", 299, null, "check"],
      ["Paneer Tikka", "veg", 299]
    ]},
    { title: "Rolls", items: [
      ["Paneer Roll or Mushroom Roll", "veg", 99],
      ["Veg Roll", "veg", 50],
      ["Egg Roll (Double Egg)", "nonveg", 60],
      ["Chicken Egg Roll", "nonveg", 130]
    ]}
  ]},

  { id: "breakfast", name: "Breakfast", hindi: "नाश्ता", groups: [
    { title: "Paratha", items: [
      ["Aloo Paratha", "veg", 50],
      ["Sattu Paratha", "veg", 50],
      ["Paneer Paratha", "veg", 90],
      ["Lachha Paratha", "veg", 45],
      ["Chicken Paratha", "nonveg", 90],
      ["Egg Paratha", "nonveg", 60],
      ["Muglai Paratha", "nonveg", 150, null, "check"]
    ]}
  ]},

  { id: "sides-drinks", name: "Sides & Drinks", hindi: "रायता, सलाद और पेय", groups: [
    { title: "Raita", items: [
      ["Mix Veg Raita", "veg", 80],
      ["Fruit Raita", "veg", 120],
      ["Bundi Raita", "veg", 90]
    ]},
    { title: "Salad", items: [
      ["Onion Salad", "veg", 40],
      ["Green Salad", "veg", 70],
      ["Green Salad (Family)", "veg", 140]
    ]},
    { title: "Beverages", items: [
      ["Tea", "veg", 25],
      ["Masala Tea", "veg", 35],
      ["Coffee", "veg", 40],
      ["Masala Cold Drink", "veg", 50],
      ["Mineral Water", "veg", "MRP"],
      ["Bhujia or Chocolate", "veg", "MRP"]
    ]}
  ]}

];