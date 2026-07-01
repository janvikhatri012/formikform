import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

function Hi({ page }) {
  // Validation Schema for Home Form
  const registerSchema = Yup.object({
    username: Yup.string()
      .min(3, "Minimum 3 characters")
      .required("Username is required"),

    email: Yup.string()
      .email("Invalid email")
      .required("Email is required"),

    password: Yup.string()
      .min(6, "Minimum 6 characters")
      .required("Password is required"),

    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password")], "Passwords must match")
      .required("Confirm Password is required"),
  });

  // ---------------- HOME ----------------

  if (page === "home") {
    return (
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-8">

        <h1 className="text-5xl font-bold text-center">
          Create Account
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          Register to continue
        </p>

        <Formik
          initialValues={{
            username: "",
            email: "",
            password: "",
            confirmPassword: "",
          }}
          validationSchema={registerSchema}
          onSubmit={(values, { resetForm }) => {
            alert("Registration Successful");
            console.log(values);
            resetForm();
          }}
        >
          <Form className="space-y-5">

            <div>
              <label className="font-semibold">Username</label>

              <Field
                name="username"
                placeholder="Enter Username"
                className="w-full border rounded-lg p-3 mt-1"
              />

              <ErrorMessage
                name="username"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <div>
              <label className="font-semibold">Email</label>

              <Field
                type="email"
                name="email"
                placeholder="example@gmail.com"
                className="w-full border rounded-lg p-3 mt-1"
              />

              <ErrorMessage
                name="email"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <div>
              <label className="font-semibold">Password</label>

              <Field
                type="password"
                name="password"
                placeholder="Enter Password"
                className="w-full border rounded-lg p-3 mt-1"
              />

              <ErrorMessage
                name="password"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <div>
              <label className="font-semibold">
                Confirm Password
              </label>

              <Field
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                className="w-full border rounded-lg p-3 mt-1"
              />

              <ErrorMessage
                name="confirmPassword"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white p-3 rounded-lg text-lg font-semibold hover:scale-105 duration-300"
            >
              Create Account
            </button>

          </Form>
        </Formik>
      </div>
    );
  }

  // ---------------- CONTACT ----------------

const contactSchema = Yup.object({
  fullname: Yup.string()
    .min(3, "Minimum 3 characters")
    .required("Full Name is required"),

  email: Yup.string()
    .email("Invalid Email")
    .required("Email is required"),

  subject: Yup.string()
    .required("Subject is required"),

  message: Yup.string()
    .min(10, "Message should contain at least 10 characters")
    .required("Message is required"),
});

if (page === "contact") {
  return (
    <div className="bg-white w-full max-w-xl rounded-2xl shadow-xl p-8">

      <h1 className="text-5xl font-bold text-center text-blue-600">
        Contact Us
      </h1>

      <p className="text-center text-gray-500 mt-2 mb-8">
        We'd love to hear from you!
      </p>

      <Formik
        initialValues={{
          fullname: "",
          email: "",
          subject: "",
          message: "",
        }}
        validationSchema={contactSchema}
        onSubmit={(values, { resetForm }) => {
          alert("Message Sent Successfully");
          console.log(values);
          resetForm();
        }}
      >
        <Form className="space-y-5">

          <div>
            <label className="font-semibold">Full Name</label>

            <Field
              name="fullname"
              placeholder="Enter your name"
              className="w-full border rounded-lg p-3 mt-1"
            />

            <ErrorMessage
              name="fullname"
              component="div"
              className="text-red-500 text-sm mt-1"
            />
          </div>

          <div>
            <label className="font-semibold">Email</label>

            <Field
              type="email"
              name="email"
              placeholder="Enter your email"
              className="w-full border rounded-lg p-3 mt-1"
            />

            <ErrorMessage
              name="email"
              component="div"
              className="text-red-500 text-sm mt-1"
            />
          </div>

          <div>
            <label className="font-semibold">Subject</label>

            <Field
              name="subject"
              placeholder="Enter subject"
              className="w-full border rounded-lg p-3 mt-1"
            />

            <ErrorMessage
              name="subject"
              component="div"
              className="text-red-500 text-sm mt-1"
            />
          </div>

          <div>
            <label className="font-semibold">Message</label>

            <Field
              as="textarea"
              rows="5"
              name="message"
              placeholder="Write your message..."
              className="w-full border rounded-lg p-3 mt-1"
            />

            <ErrorMessage
              name="message"
              component="div"
              className="text-red-500 text-sm mt-1"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
          >
            Send Message
          </button>

        </Form>
      </Formik>

    </div>
  );
}

  // ---------------- FEEDBACK ----------------

const feedbackSchema = Yup.object({
  student: Yup.string()
    .min(3, "Minimum 3 characters")
    .required("Student Name is required"),

  age: Yup.number()
    .typeError("Age must be a number")
    .min(18, "Minimum age is 18")
    .max(60, "Maximum age is 60")
    .required("Age is required"),

  gender: Yup.string().required("Please select gender"),

  course: Yup.string().required("Please select a course"),

  rating: Yup.string().required("Please give a rating"),

  comments: Yup.string()
    .min(10, "Minimum 10 characters")
    .required("Comments are required"),
});

if (page === "feedback") {
  return (
    <div className="bg-white w-full max-w-xl rounded-2xl shadow-xl p-8">

      <h1 className="text-5xl font-bold text-center text-purple-600">
        Feedback Form
      </h1>

      <p className="text-center text-gray-500 mt-2 mb-8">
        We'd love your feedback!
      </p>

      <Formik
        initialValues={{
          student: "",
          age: "",
          gender: "",
          course: "",
          rating: "",
          comments: "",
        }}
        validationSchema={feedbackSchema}
        onSubmit={(values, { resetForm }) => {
          alert("Feedback Submitted Successfully!");
          console.log(values);
          resetForm();
        }}
      >
        <Form className="space-y-5">

          {/* Student Name */}
          <div>
            <label className="font-semibold">Student Name</label>
            <Field
              name="student"
              placeholder="Enter your name"
              className="w-full border rounded-lg p-3 mt-1"
            />
            <ErrorMessage
              name="student"
              component="div"
              className="text-red-500 text-sm"
            />
          </div>

          {/* Age */}
          <div>
            <label className="font-semibold">Age</label>
            <Field
              name="age"
              placeholder="Enter age"
              className="w-full border rounded-lg p-3 mt-1"
            />
            <ErrorMessage
              name="age"
              component="div"
              className="text-red-500 text-sm"
            />
          </div>

          {/* Gender */}
          <div>
            <label className="font-semibold block mb-2">Gender</label>

            <label className="mr-5">
              <Field type="radio" name="gender" value="Male" />
              <span className="ml-2">Male</span>
            </label>

            <label className="mr-5">
              <Field type="radio" name="gender" value="Female" />
              <span className="ml-2">Female</span>
            </label>

            <label>
              <Field type="radio" name="gender" value="Other" />
              <span className="ml-2">Other</span>
            </label>

            <ErrorMessage
              name="gender"
              component="div"
              className="text-red-500 text-sm mt-2"
            />
          </div>

          {/* Course */}
          <div>
            <label className="font-semibold">Course</label>

            <Field
              as="select"
              name="course"
              className="w-full border rounded-lg p-3 mt-1"
            >
              <option value="">Select Course</option>
              <option>React JS</option>
              <option>Java</option>
              <option>Python</option>
              <option>MERN Stack</option>
            </Field>

            <ErrorMessage
              name="course"
              component="div"
              className="text-red-500 text-sm"
            />
          </div>

          {/* Rating */}
          <div>
            <label className="font-semibold">Rating</label>

            <Field
              as="select"
              name="rating"
              className="w-full border rounded-lg p-3 mt-1"
            >
              <option value="">Select Rating</option>
              <option>⭐ 1</option>
              <option>⭐⭐ 2</option>
              <option>⭐⭐⭐ 3</option>
              <option>⭐⭐⭐⭐ 4</option>
              <option>⭐⭐⭐⭐⭐ 5</option>
            </Field>

            <ErrorMessage
              name="rating"
              component="div"
              className="text-red-500 text-sm"
            />
          </div>

          {/* Comments */}
          <div>
            <label className="font-semibold">Comments</label>

            <Field
              as="textarea"
              rows="4"
              name="comments"
              placeholder="Write your feedback..."
              className="w-full border rounded-lg p-3 mt-1"
            />

            <ErrorMessage
              name="comments"
              component="div"
              className="text-red-500 text-sm"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-4">

            <button
              type="submit"
              className="flex-1 bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-semibold transition"
            >
              Submit
            </button>

            <button
              type="reset"
              className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-3 rounded-lg font-semibold transition"
            >
              Reset
            </button>

          </div>

        </Form>
      </Formik>

    </div>
  );
}

  return null;
}

export default Hi;