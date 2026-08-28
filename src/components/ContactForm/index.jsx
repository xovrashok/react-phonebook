import { useId } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useDispatch } from "react-redux";
import { addContact } from "../../redux/contactsSlice";
import * as Yup from "yup";
import { nanoid } from "nanoid";
import toast from "react-hot-toast";

const FeedbackSchema = Yup.object().shape({
  name: Yup.string()
    .min(3, "Too Short!")
    .max(50, "Too Long!")
    .required("Required"),
  number: Yup.string()
    .matches(/^[0-9\- ]+$/, "Only numbers, spaces, and hyphens")
    .min(3, "Too Short!")
    .max(50, "Too Long!")
    .required("Required"),
  category: Yup.string().required("Required"),
});

const ContactForm = ({ initialValues }) => {
  const dispatch = useDispatch();
  const nameFieldId = useId();
  const numberFieldId = useId();

  const defaultValues = {
    name: "",
    number: "",
    category: "work",
    ...initialValues,
  };

  const notify = () => toast.success("Contact added successfully!");

  const handleSubmit = (values, actions) => {
    const newContact = {
      id: nanoid(),
      ...values,
    };

    dispatch(addContact(newContact));
    actions.resetForm();
    notify();
  };

  return (
    <div className="w-full max-w-md mb-8">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-slate-100 tracking-tight">
          Add New Contact
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          Save details directly into your workspace registry
        </p>
      </div>

      <Formik
        initialValues={defaultValues}
        onSubmit={handleSubmit}
        validationSchema={FeedbackSchema}
      >
        {({ errors, touched, values, setFieldValue }) => (
          <Form className="p-6 bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
                Category
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "work", label: "Work" },
                  { id: "personal", label: "Personal" },
                  { id: "lead", label: "Lead" },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setFieldValue("category", cat.id)}
                    className={`py-1.5 px-3 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      values.category === cat.id
                        ? "bg-slate-100 text-slate-950 border-slate-100"
                        : "bg-slate-950/60 text-slate-400 border-slate-800 hover:border-slate-700"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <label
                  htmlFor={nameFieldId}
                  className="text-xs font-semibold tracking-wider text-slate-300 uppercase"
                >
                  Full Name
                </label>
                <ErrorMessage
                  name="name"
                  component="span"
                  className="text-[11px] text-rose-400 font-medium"
                />
              </div>

              <div className="relative flex items-center">
                <span className="absolute left-3.5 text-slate-500">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </span>
                <Field
                  type="text"
                  name="name"
                  id={nameFieldId}
                  placeholder="e.g. Alex Morgan"
                  className={`w-full pl-10 pr-4 py-2.5 bg-slate-950/80 border rounded-xl text-slate-100 text-sm placeholder-slate-600 focus:outline-none transition-colors ${
                    touched.name && errors.name
                      ? "border-rose-500/60"
                      : "border-slate-800 focus:border-slate-500"
                  }`}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <label
                  htmlFor={numberFieldId}
                  className="text-xs font-semibold tracking-wider text-slate-300 uppercase"
                >
                  Phone Number
                </label>
                <ErrorMessage
                  name="number"
                  component="span"
                  className="text-[11px] text-rose-400 font-medium"
                />
              </div>

              <div className="relative flex items-center">
                <span className="absolute left-3.5 text-slate-500">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </span>
                <Field
                  type="text"
                  name="number"
                  id={numberFieldId}
                  placeholder="e.g. 555-019-2834"
                  className={`w-full pl-10 pr-4 py-2.5 bg-slate-950/80 border rounded-xl text-slate-100 text-sm placeholder-slate-600 focus:outline-none transition-colors ${
                    touched.number && errors.number
                      ? "border-rose-500/60"
                      : "border-slate-800 focus:border-slate-500"
                  }`}
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-2 w-full py-2.5 px-4 bg-slate-100 hover:bg-white text-slate-950 font-medium text-sm rounded-xl transition-colors active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer shadow-sm"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  d="M12 4v16m8-8H4"
                />
              </svg>
              <span>Add Contact</span>
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default ContactForm;
