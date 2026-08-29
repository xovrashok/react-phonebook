import Modal from "react-modal";
import { Formik, Form, Field, ErrorMessage } from "formik";
import toast from "react-hot-toast";
import * as Yup from "yup";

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

const EditContactModal = ({
  isOpen,
  onRequestClose,
  id,
  name,
  number,
  category = "work",
  handleEdit,
  handleCancel,
}) => {
  const notify = () => toast.success("Contact updated successfully!");

  const initialValues = {
    name: name || "",
    number: number || "",
    category: category || "work",
  };

  const handleSubmit = (values) => {
    handleEdit({ id, ...values });
    notify();
    handleCancel();
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      overlayClassName="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50"
      className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl focus:outline-none"
    >
      <div className="flex flex-col gap-4">
        <h3 className="text-base font-semibold text-slate-100">
          Edit Contact Info
        </h3>

        <Formik
          initialValues={initialValues}
          enableReinitialize
          validationSchema={FeedbackSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Name
                </label>
                <Field
                  type="text"
                  name="name"
                  className="w-full px-3 py-2 bg-slate-800/80 border border-slate-700/80 rounded-xl text-slate-100 text-xs focus:outline-none focus:border-indigo-500 transition-colors"
                />
                <ErrorMessage
                  name="name"
                  component="div"
                  className="text-rose-400 text-[10px] mt-1"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Number
                </label>
                <Field
                  type="text"
                  name="number"
                  className="w-full px-3 py-2 bg-slate-800/80 border border-slate-700/80 rounded-xl text-slate-100 text-xs focus:outline-none focus:border-indigo-500 transition-colors"
                />
                <ErrorMessage
                  name="number"
                  component="div"
                  className="text-rose-400 text-[10px] mt-1"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Category
                </label>
                <Field
                  as="select"
                  name="category"
                  className="w-full px-3 py-2 bg-slate-800/80 border border-slate-700/80 rounded-xl text-slate-100 text-xs focus:outline-none focus:border-indigo-500 transition-colors"
                >
                  <option value="work">Work</option>
                  <option value="personal">Personal</option>
                  <option value="lead">Lead</option>
                </Field>
                <ErrorMessage
                  name="category"
                  component="div"
                  className="text-rose-400 text-[10px] mt-1"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-3.5 py-2 text-xs font-medium text-slate-400 hover:text-slate-200 bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 rounded-xl transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-3.5 py-2 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl transition-colors cursor-pointer shadow-sm active:scale-[0.98]"
                >
                  Save Changes
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </Modal>
  );
};

export default EditContactModal;
