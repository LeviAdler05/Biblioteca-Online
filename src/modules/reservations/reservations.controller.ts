import { Request, Response, NextFunction } from 'express';
import { ReservationsService } from './reservations.service';
import { CreateReservationInput } from './dtos';
import { AuthenticatedRequest } from '../../shared/types';

export class ReservationsController {
  private reservationsService: ReservationsService;

  constructor() {
    this.reservationsService = new ReservationsService();
  }

  createReservation = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const authenticatedReq = req as AuthenticatedRequest;
      const userId = authenticatedReq.user!.userId;
      const reservationData: CreateReservationInput = req.body;

      const reservation = await this.reservationsService.createReservation(userId, reservationData);

      res.status(201).json({
        success: true,
        data: reservation,
      });
    } catch (error) {
      next(error);
    }
  };

  getUserReservations = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const authenticatedReq = req as AuthenticatedRequest;
      const userId = authenticatedReq.user!.userId;

      const reservations = await this.reservationsService.getUserReservations(userId);

      res.json({
        success: true,
        data: reservations,
      });
    } catch (error) {
      next(error);
    }
  };

  cancelReservation = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const authenticatedReq = req as AuthenticatedRequest;
      const userId = authenticatedReq.user!.userId;
      const { id } = req.params;

      const result = await this.reservationsService.cancelReservation(userId, id);

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };

  getReservationById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const authenticatedReq = req as AuthenticatedRequest;
      const userId = authenticatedReq.user!.userId;
      const { id } = req.params;

      const reservation = await this.reservationsService.getReservationById(userId, id);

      res.json({
        success: true,
        data: reservation,
      });
    } catch (error) {
      next(error);
    }
  };
}
