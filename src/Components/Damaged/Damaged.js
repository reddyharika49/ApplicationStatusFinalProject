import React from "react";
import { Formik, Field, Form } from "formik";
import Inputbox from "../../Widgets/Inputbox/Input_box";
import Dropdown from "../../Widgets/Dropdown/Dropdown";
import { Button } from "@mui/material";
import styles from "./Damaged.module.css";

const Damaged = () => {
  const initialValues = {
    applicationNo: "257000006",
    zoneName: "",
    campusName: "",
    proName: "",
    dgmName: "",
    status: "",
    reason: "",
  };

  const handleSubmit = (values) => {
    console.log("Form submitted:", values);
  };

  const fields = [
    [
      { name: "applicationNo", label: "Application No", component: Inputbox, disabled: true },
      { name: "zoneName", label: "Zone Name", component: Dropdown, results: ["Option 1", "Option 2", "Option 3"] },
      { name: "campusName", label: "Campus Name", component: Dropdown, results: ["Option 1", "Option 2", "Option 3"] },
    ],
    [
      { name: "proName", label: "Pro Name", component: Dropdown, results: ["Option 1", "Option 2", "Option 3"] },
      { name: "dgmName", label: "DGM Name", component: Dropdown, results: ["Option 1", "Option 2", "Option 3"] },
      { name: "status", label: "Status", component: Dropdown, results: ["Option 1", "Option 2", "Option 3"] },
    ],
    [
      { name: "reason", label: "Enter The Reason", component: "textarea", className: styles.Damaged_damaged_Text_Area },
    ],
  ];

  return (
    <div className={styles.Damaged_damaged_Page_Wrapper}>
      <Formik initialValues={initialValues} onSubmit={handleSubmit}>
        {({ setFieldValue }) => (
          <Form className={styles.Damaged_damaged_Form_Wrapper}>
            {fields.map((row, rowIndex) => (
              <div key={rowIndex} className={styles.Damaged_damaged_Field_Row}>
                {row.map((field) => (
                  <div key={field.name} className={styles.Damaged_damaged_Field_Column}>
                    <label className={styles.Damaged_damaged_Label}>{field.label}</label>
                    <Field
                      name={field.name}
                      component={field.component}
                      className={field.className || styles.Damaged_damaged_Input}
                      disabled={field.disabled}
                      results={field.results}
                      onChange={setFieldValue}
                    />
                  </div>
                ))}
              </div>
            ))}
            <Button
              type="submit"
              variant="contained"
              color="primary"
              className={styles.Damaged_damaged_Submit_Button}
            >
              Submit
            </Button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Damaged;