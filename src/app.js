import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import multer from "multer";

// Import controllers
import * as UserController from "./controllers/UserController.js";
import * as AboutController from "./controllers/AboutController.js";
import * as SkillsController from "./controllers/SkillController.js";
import * as ProjectsController from "./controllers/ProjectController.js";
import * as BlogsController from "./controllers/BlogController.js";
import * as ExperienceController from "./controllers/ExperienceController.js";
import * as TestimonialsController from "./controllers/TestimonialController.js";
import * as ServicesController from "./controllers/ServiceController.js";
import * as MediaController from "./controllers/MediaController.js";
import * as MessageController from "./controllers/MessageController.js";
import * as ImageUploadController from "./controllers/ImageUploadController.js";

// Middleware
import verifyUser from "./middleware/verifyUser.js";
import { uploadImageService } from "./services/imageService.js";

const app = express();
const upload = multer({ storage: multer.memoryStorage() });

/* ----------------------------------
   Middleware
---------------------------------- */
app.use(
  cors({
    origin: true,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["content-type", "authorization"],
  })
);

app.use(express.json());
app.use(cookieParser());

/* ----------------------------------
   Auth Routes
---------------------------------- */
app.post("/login", UserController.login);
app.get("/me", UserController.fetchMe);
app.get("/logout", UserController.logout);

/* ----------------------------------
   About Routes
---------------------------------- */
app.get("/about", AboutController.getAbout);
app.put("/about", verifyUser, AboutController.updateAbout);

/* ----------------------------------
   Skills Routes
---------------------------------- */
app.get("/skills", SkillsController.getSkills);
app.post("/skills", verifyUser, SkillsController.createSkill);
app.put("/skills/:id", verifyUser, SkillsController.updateSkill);
app.delete("/skills/:id", verifyUser, SkillsController.deleteSkill);

/* ----------------------------------
   Projects Routes
---------------------------------- */
app.get("/projects", ProjectsController.getProjects);
app.post("/projects", verifyUser, ProjectsController.createProject);
app.put("/projects/:id", verifyUser, ProjectsController.updateProject);
app.delete("/projects/:id", verifyUser, ProjectsController.deleteProject);

/* ----------------------------------
   Blogs Routes
---------------------------------- */
app.get("/blogs", BlogsController.getBlogs);
app.post("/blogs", verifyUser, BlogsController.createBlog);
app.put("/blogs/:id", verifyUser, BlogsController.updateBlog);
app.delete("/blogs/:id", verifyUser, BlogsController.deleteBlog);

/* ----------------------------------
   Experience Routes
---------------------------------- */
app.get("/experience", ExperienceController.getExperience);
app.post("/experience", verifyUser, ExperienceController.createExperience);
app.put("/experience/:id", verifyUser, ExperienceController.updateExperience);
app.delete(
  "/experience/:id",
  verifyUser,
  ExperienceController.deleteExperience
);

/* ----------------------------------
   Testimonials Routes
---------------------------------- */
app.get("/testimonials", TestimonialsController.getTestimonials);
app.post("/testimonials", verifyUser, TestimonialsController.createTestimonial);
app.put(
  "/testimonials/:id",
  verifyUser,
  TestimonialsController.updateTestimonial
);
app.delete(
  "/testimonials/:id",
  verifyUser,
  TestimonialsController.deleteTestimonial
);

/* ----------------------------------
   Services Routes
---------------------------------- */
app.get("/services", ServicesController.getServices);
app.post("/services", verifyUser, ServicesController.createService);
app.put("/services/:id", verifyUser, ServicesController.updateService);
app.delete("/services/:id", verifyUser, ServicesController.deleteService);

/* ----------------------------------
   Media Routes
---------------------------------- */
app.post(
  "/upload-media",
  verifyUser,
  upload.single("file"),
  MediaController.uploadMedia
);

app.get("/media", MediaController.getMedia);

app.put(
  "/media/:id",
  verifyUser,
  upload.single("file"),
  MediaController.updateMedia
);

app.delete("/media/:id", verifyUser, MediaController.deleteMedia);

/* ----------------------------------
   Message Routes
---------------------------------- */
app.post("/message", MessageController.createMessage);
app.get("/messages", MessageController.getMessages);

/* ----------------------------------
   Image Upload Route
---------------------------------- */
app.post(
  "/upload-image",
  verifyUser,
  upload.single("file"),
  ImageUploadController.uploadImage
);
app.delete("/image/:id", verifyUser, upload.single("file"), uploadImageService);

/* ----------------------------------
   Test Route
---------------------------------- */
app.get("/", (req, res) => res.send("Custom CMS Backend Running 🚀"));

export default app;
