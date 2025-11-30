import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import authRoutes from "./routes/auth.routes";
import walletRoutes from "./routes/wallet.routes";
import depositRoutes from "./routes/deposit.routes";
import shopRoutes from "./routes/shop.routes";
import lootboxRoutes from "./routes/lootbox.routes";
import dungeonRoutes from "./routes/dungeon.routes";
import blacksmithRoutes from "./routes/blacksmith.routes";

// import { errorHandler } from "./middleware/errorMiddleware";

const app = express();

app.use(cors({ origin: "*" }));
app.use(express.json());
app.use(helmet());
app.use(morgan("dev"));

// Routes
app.use("/auth", authRoutes);
app.use("/wallet", walletRoutes);
app.use("/deposit", depositRoutes);
app.use("/shop", shopRoutes);
app.use("/lootbox", lootboxRoutes);
app.use("/dungeon", dungeonRoutes);
app.use("/blacksmith", blacksmithRoutes);

// Error handler
// app.use(errorHandler);

export default app;
