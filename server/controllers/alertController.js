const GroceryItem =
require("../models/GroceryItem");

exports.getExpiryAlerts =
async (req, res) => {

try {

```
const today =
  new Date();

const next7Days =
  new Date();

next7Days.setDate(
  today.getDate() + 7
);

const items =
  await GroceryItem.find({
    user: req.user.id
  });

const expiringItems =
  items.filter(item => {

    if (!item.expiryDate)
      return false;

    return (
      new Date(
        item.expiryDate
      ) <= next7Days
    );

  });

res.status(200).json(
  expiringItems
);
```

} catch (error) {

```
res.status(500).json({
  message: error.message
});
```

}

};
