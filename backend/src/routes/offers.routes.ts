import { Router } from "express";
import { OfferController } from "../controllers/offers.controller.ts";
import { createOfferValidator } from "../validators/offers.ts";
import { validate } from "../middlewares/validateData.ts";

export class OffersRoutes {
  static get router(): Router {
    const router = Router();
    const offerController = new OfferController();

    router.post("/", createOfferValidator, validate, offerController.createOffer);
    router.get("/", offerController.getOffers);

    return router;
  }
}
