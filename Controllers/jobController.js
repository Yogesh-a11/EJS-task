import JobApplication from "../models/JobApplication.js";

export const showJobForm = (req, res) => {
  res.render("jobForm");
};

export const applyJob = async (req, res) => {
  const { fullName, email, phone, resumeLink, experience } = req.body;

  if (!fullName || !email || !phone || !resumeLink) return res.send("All fields are required");

  await JobApplication.create({
    user: req.user.id,
    fullName,
    email,
    phone,
    resumeLink,
    experience,
  });

  res.render('success');
};
