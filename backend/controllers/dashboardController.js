const User = require("../models/User");

// =======================
// DASHBOARD STATS
// =======================

exports.getDashboardStats = async (
    req,
    res
) => {

    try {

        const totalUsers =
            await User.countDocuments();

        const activeUsers =
            await User.countDocuments({
                status: "Active"
            });

        const inactiveUsers =
            await User.countDocuments({
                status: "Inactive"
            });

        const last7Days = new Date();

        last7Days.setDate(
            last7Days.getDate() - 7
        );

        const Product =
  require("../models/Product");

const totalProducts =
  await Product.countDocuments();

const activeProducts =
  await Product.countDocuments({
    status: "Active",
  });

const outOfStock =
  await Product.countDocuments({
    stock: 0,
  });

        const newUsers =
            await User.countDocuments({
                createdAt: {
                    $gte: last7Days
                }
            });

        const recentUsers =
            await User.find()
                .select(
                    "name email status createdAt"
                )
                .sort({
                    createdAt: -1
                })
                .limit(5);

        res.status(200).json({
            success: true,
            stats: {
totalUsers,
activeUsers,
inactiveUsers,

totalProducts,
activeProducts,
outOfStock
},
            recentUsers
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }

};