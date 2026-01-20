import { TestimonialModel } from "../models/TestimonialModel.js";

export const getTestimonials = async (_, res) => {
  try {
    const testimonials = await TestimonialModel.getAll();
    res.json({ responseDetails: { testimonials } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createTestimonial = async (req, res) => {
  try {
    const testimonial = await TestimonialModel.create(req.body.testimonial);
    res.status(201).json({ responseDetails: { testimonial } });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateTestimonial = async (req, res) => {
  try {
    const testimonial = await TestimonialModel.update(req.params.id, req.body);
    res.json({ responseDetails: { testimonial } });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteTestimonial = async (req, res) => {
  try {
    const testimonial = await TestimonialModel.delete(req.params.id);
    res.json({
      responseDetails: {
        message: "Testimonial deleted successfully",
        id: testimonial.id,
      },
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
