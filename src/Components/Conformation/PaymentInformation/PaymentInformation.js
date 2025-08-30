import React, { useState, useEffect } from "react";
import { Formik, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import Inputbox from "../../../Widgets/Inputbox/Input_box";
import Dropdown from "../../../Widgets/Dropdown/Dropdown";
import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
  Typography,
} from "@mui/material";
import styles from "./PaymentInformation.module.css";
import StudentInfoHeader from "../StudentInformation/StudentInfoHeader";

const dropdownFields = [
  { label: "Join Year", name: "joinYear", options: ["2023", "2024"] },
  { label: "Stream", name: "stream", options: ["MPC", "BIPC"] },
  { label: "Program", name: "program", options: ["Regular", "Integrated"] },
  { label: "Exam Program", name: "examProgram", options: ["JEE", "NEET"] },
  { label: "Course Name", name: "courseName", options: ["Course A", "Course B"], searchable: true },
  { label: "Batch Name", name: "batchName", options: ["Batch 1", "Batch 2"], searchable: true },
  { label: "Section", name: "section", options: ["A", "B"] },
];

const inputFields = [
  { label: "Course Batch Start Date", name: "startDate", type: "date" },
  { label: "Course Batch End Date", name: "endDate", type: "date" },
  { label: "Course Fee", name: "courseFee", placeholder: "Enter Fee" },
];

const headerItems = [
  { label: "Application No", value: "MPC" },
  { label: "PRO Name", value: "Direct Walkin" },
  { label: "PRO Mobile No", value: "Inter with NPL" },
  { label: "PRO Campus", value: "Residential" },
];

const validationSchema = Yup.object().shape({
  joinYear: Yup.string().required("This field is required"),
  stream: Yup.string().required("This field is required"),
  program: Yup.string().required("This field is required"),
  examProgram: Yup.string().required("This field is required"),
  courseName: Yup.string().required("This field is required"),
  batchName: Yup.string().required("This field is required"),
  section: Yup.string().required("This field is required"),
  startDate: Yup.date().required("This field is required"),
  endDate: Yup.date()
    .required("This field is required")
    .min(Yup.ref("startDate"), "End date must be after start date."),
  courseFee: Yup.number()
    .typeError("Invalid fee amount.")
    .positive("Invalid fee amount.")
    .required("This field is required"),
});

const PaymentInformation = ({ onBack, onSubmit }) => {
  const initialValues = Object.fromEntries(
    [...dropdownFields, ...inputFields].map((f) => [f.name, ""])
  );

  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      const data = [
        {
          head: "Tuition",
          amount: 5000,
          receiptNo: "R123",
          mode: "Cash",
          status: "Paid",
          date: "2025-08-01",
        },
        {
          head: "Admission",
          amount: 2000,
          receiptNo: "R124",
          mode: "Card",
          status: "Pending",
          date: "2025-08-05",
        },
      ];
      setPayments(data);
      setLoading(false);
    }, 500);
  }, []);

  const hasPaidRow = payments.some((p) => p.status === "Paid");

  const handleSubmit = (values) => {
    if (onSubmit) {
      onSubmit(values);
    } else {
      alert("Payment Information Submitted!");
    }
  };

  return (
    <div className={styles.Payment_Information_payment_information}>
      <StudentInfoHeader items={headerItems} />

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, handleChange, errors, touched, isValid }) => (
          <Form className={styles.Payment_Information_form}>
            <div className={styles.Payment_Information_form_grid}>
              {dropdownFields.map((f) => (
                <div key={f.name}>
                  <Dropdown
                    dropdownname={f.label}
                    name={f.name}
                    value={values[f.name]}
                    onChange={handleChange}
                    results={f.options}
                    searchable={f.searchable || false}
                    dropdownsearch={false}
                  />
                  <ErrorMessage
                    name={f.name}
                    component="div"
                    style={{ color: "red", fontSize: "12px" }}
                  />
                </div>
              ))}

              {inputFields.map((f) => (
                <div key={f.name}>
                  <Inputbox
                    label={f.label}
                    type={f.type || "text"}
                    name={f.name}
                    placeholder={f.placeholder}
                    value={values[f.name]}
                    onChange={handleChange}
                  />
                  <ErrorMessage
                    name={f.name}
                    component="div"
                    style={{ color: "red", fontSize: "12px" }}
                  />
                </div>
              ))}
            </div>

            <div className={styles.Payment_Information_table_wrapper}>
              <Typography variant="h6" gutterBottom>
              </Typography>
              {loading ? (
                <Typography>Loading payments...</Typography>
              ) : payments.length === 0 ? (
                <Typography color="error">
                  No payments found. Please complete the fee transaction before confirming admission.
                </Typography>
              ) : (
                <Table className={styles.Payment_Information_table}>
                  <TableHead>
                    <TableRow>
                      {[
                        "HEADS",
                        "FEE AMOUNT",
                        "RECEIPT NO",
                        "PAYMENT MODE",
                        "PAYMENT STATUS",
                        "PAYMENT DATE",
                      ].map((h) => (
                        <TableCell key={h}>{h}</TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {payments.map((p, idx) => (
                      <TableRow key={idx}>
                        <TableCell>{p.head}</TableCell>
                        <TableCell>{p.amount}</TableCell>
                        <TableCell>{p.receiptNo}</TableCell>
                        <TableCell>{p.mode}</TableCell>
                        <TableCell>{p.status}</TableCell>
                        <TableCell>{p.date}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </div>

            <div className={styles.Payment_Information_submit_wrapper}>
              <Button
                type="submit"
                className={styles.Payment_Information_submit_btn}
                variant="contained"
                disabled={!isValid || !hasPaidRow}
              >
                Submit
              </Button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default PaymentInformation;