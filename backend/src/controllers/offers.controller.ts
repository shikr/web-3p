import type { Request, Response } from "express";
import { Offer } from "../models/Offer.ts";
import { generateSixDigitCode } from "../utils/generateCode.util.ts";

export class OfferController {
  public async createOffer(req: Request, res: Response) {
    try {
      const { name, discountPercentage } = req.body;
      const code = generateSixDigitCode();

      const offer = await Offer.create({ name, discountPercentage, code, isUsed: false });

      res.status(201).json({ message: "offer created", offer });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "internal server error" });
    }
  }

  public async getOffers(req: Request, res: Response) {
    try {
      const offers = await Offer.findAll({
        where: {
          isUsed: false,
        },
        order: [["id", "ASC"]],
      });

      res.status(200).json(offers);
    } catch {
      res.status(200).json({ message: "internal server error" });
    }
  }
}
