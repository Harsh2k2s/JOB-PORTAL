const applicationModel = require("../models/application_model");
const jobModel = require("../models/job_model");

// 1. Job Apply Karne Ka Logic
module.exports.applyJob = async function (req, res) {
  try {
    const userId = req.id; // Auth middleware se userId milti hai
    const jobId = req.params.id;

    if (!jobId) {
      return res.status(400).json({
        message: "Job id is required.",
        success: false,
      });
    }

    // Check if user has already applied
    const existingApplication = await applicationModel.findOne({
      job: jobId,
      applicant: userId,
    });

    if (existingApplication) {
      return res.status(400).json({
        message: "You have already applied for this job.",
        success: false,
      });
    }

    // Check if job exists
    const job = await jobModel.findById(jobId);
    if (!job) {
      return res.status(404).json({
        message: "Job not found.",
        success: false,
      });
    }

    // Create new application
    const newApplication = await applicationModel.create({
      job: jobId,
      applicant: userId,
    });

    // Push application ID into job's applications array
    job.applications.push(newApplication._id);
    await job.save();

    return res.status(201).json({
      message: "Job applied successfully.",
      success: true,
      application: newApplication,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

// 2. User Dwara Apply Ki Gayi Jobs Ko Fetch Karna
module.exports.getAppliedJobs = async function (req, res) {
  try {
    const userId = req.id;
    const application = await applicationModel.find({ applicant: userId }).sort({ createdAt: -1 }).populate({
      path: 'job',
      options: { sort: { createdAt: -1 } },
      populate: {
        path: 'company',
        options: { sort: { createdAt: -1 } }
      }
    });

    if (!application || application.length === 0) {
      return res.status(404).json({
        message: 'No Applications found',
        success: false
      });
    }

    return res.status(200).json({
      application,
      success: true
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

// 3. Admin Ke Liye: Dekhna Ki Is Job Par Kitne Users Ne Apply Kiya Hai
module.exports.getApplicants = async function (req, res) {
  try {
    const jobId = req.params.id;
    const job = await jobModel.findById(jobId).populate({
      path: 'applications',
      options: { sort: { createdAt: -1 } },
      populate: {
        path: 'applicant'
      }
    });

    if (!job) {
      return res.status(404).json({
        message: 'Job not found.',
        success: false
      });
    }

    return res.status(200).json({
      job,
      success: true
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

// 4. Admin Ke Liye: Application Status Update Karna (Accepted / Rejected)
module.exports.updateStatus = async function (req, res) {
  try {
    const { status } = req.body;
    const applicationId = req.params.id;

    if (!status) {
      return res.status(400).json({
        message: 'Status is required.',
        success: false
      });
    }

    // Find the application by ID
    const application = await applicationModel.findByIdfindOne({
        _id: applicationId
    });
    if (!application) {
      return res.status(404).json({
        message: 'Application not found',
        success: false
      });
    }

    // Update the status
    application.status = status.toLowerCase();
    await application.save();

    return res.status(200).json({
      message: 'Status updated successfully.',
      success: true
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};