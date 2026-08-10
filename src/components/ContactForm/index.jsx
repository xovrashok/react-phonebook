import { useId } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const FeedbackSchema = Yup.object().shape({
  name: Yup.string()
    .min(3, "Too Short!")
    .max(50, "Too Long!")
    .required("This field is required!"),
  number: Yup.string()
    .matches(/^[0-9\- ]+$/, "Only numbers, spaces, and hyphens allowed")
    .min(3, "Too Short!")
    .max(50, "Too Long!")
    .required("This field is required!"),
});

const ContactForm = ({ initialValues, onSubmit }) => {
  const nameFieldId = useId();
  const numberFieldId = useId();

  return (
    <div>
      <h1 className="mt-5 text-2xl">Phonebook</h1>
      <Formik
        initialValues={initialValues}
        onSubmit={onSubmit}
        validationSchema={FeedbackSchema}
      >
        <Form className="flex flex-col gap-5 max-w-xs m-4 p-10 rounded-md border border-white">
          <div className="flex flex-col">
            <label htmlFor={nameFieldId}>Name</label>
            <Field
              type="text"
              name="name"
              className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              id={nameFieldId}
            />
            <ErrorMessage
              name="name"
              component="span"
              className="flex justify-center"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor={numberFieldId}>Number</label>
            <Field
              type="text"
              name="number"
              className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              id={numberFieldId}
            />
            <ErrorMessage
              name="number"
              component="span"
              className="flex justify-center"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors cursor-pointer"
          >
            Add contact
          </button>
        </Form>
      </Formik>
    </div>
  );
};

export default ContactForm;
