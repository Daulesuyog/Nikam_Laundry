// import jwt from "jsonwebtoken";

// let fails = 0;
// let lockeduntil = 0;

// export const login = async (req, res) => {
//   if (Date.now() < lockeduntil)
//     return res.status(403).json({ message: "५ मिनिटांनी पुन्हा प्रयत्न करा" });
//   if (req.body.pin !== process.env.OWNER_PIN) {
//     if (++fails >= 5) {
//       fails = 0;
//       lockeduntil = Date.now() + 300000; //locked for 5 min
//       return res.status(403).json({ message: "चुकीचा PIN" });
//     }
//     fails = 0;
//     return res.json({
//       token: jwt.sign({ role: "owner" }, process.env.JWT_SECRET, {
//         expiresIn: "30d",
//       }),
//     });
//   }
// };

// export const auth = async (req, res) => {
//   try {
//     jwt.verify(req.headers.authorization?.split("")[1], process.env.JWT_SECRET);
//     next();
//   } catch (error) {
//     res.status(401).json({ error: "पुन्हा लॉगिन करा" });
//   }
// };


import jwt from "jsonwebtoken";

let fails = 0;
let lockeduntil = 0;
export const login = async (req, res) => {
    try {
        if (Date.now() < lockeduntil) {
            return res.status(403).json({
                message: "५ मिनिटांनी पुन्हा प्रयत्न करा"
            });
        }

        const { pin } = req.body;
        if (pin !== process.env.OWNER_PIN) {
            fails++;

            if (fails >= 5) {
                fails = 0;
                lockeduntil = Date.now() + 300000;

                return res.status(403).json({
                    message: "चुकीचा PIN. ५ मिनिटांसाठी लॉक केले आहे."
                });
            }

            return res.status(401).json({
                message: "चुकीचा PIN"
            });
        }

        fails = 0;

        const token = jwt.sign(
            { role: "owner" },
            process.env.JWT_SECRET,
            { expiresIn: "30d" }
        );

        return res.json({ token });

    } catch (error) {
        console.error("Login Error:", error);

        return res.status(500).json({
            message: "Login failed"
        });
    }
};

export const auth = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                error: "Token missing. पुन्हा लॉगिन करा"
            });
        }

        jwt.verify(token, process.env.JWT_SECRET);

        next();

    } catch (error) {
        return res.status(401).json({
            error: "Invalid or expired token. पुन्हा लॉगिन करा"
        });
    }
};
