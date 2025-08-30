import React from "react";
import { FieldArray } from "formik";
import Inputbox from "../../Widgets/Inputbox/Input_box";
import Dropdown from "../../Widgets/Dropdown/Dropdown";
import { Button } from "@mui/material";
import TrendingUpIcon from "../../Asserts/ApplicationStatus/Trending up.svg";
import CashIcon from "../../Asserts/ApplicationStatus/Cash (1).svg";
import DDIcon from "../../Asserts/ApplicationStatus/DD (1).svg";
import * as Yup from "yup";
import styles from "./GeneralInfoSection.module.css";
import CloseIcon from "@mui/icons-material/Close";
import ClearIcon from "@mui/icons-material/Clear";
 
const siblingValidationSchema = Yup.object().shape({
  siblingInformation: Yup.array().of(
    Yup.object().shape({
      fullName: Yup.string()
        .required("Full Name is required")
        .matches(/^[a-zA-Z\s]*$/, "Full Name can only contain letters and spaces"),
      relationType: Yup.string().required("Relation Type is required"),
      class: Yup.string().required("Class is required"),
      schoolName: Yup.string().required("School Name is required"),
      gender: Yup.string().required("Gender is required"),
    })
  ),
});
 
const validationSchema = Yup.object().shape({
  category: Yup.string().required("Category is required"),
  siblingInformation: Yup.array().of(
    Yup.object().shape({
      fullName: Yup.string()
        .required("Full Name is required")
        .matches(/^[a-zA-Z\s]*$/, "Full Name can only contain letters and spaces"),
      relationType: Yup.string().required("Relation Type is required"),
      class: Yup.string().required("Class is required"),
      schoolName: Yup.string().required("School Name is required"),
      gender: Yup.string().required("Gender is required"),
    })
  ),
});
 
const GeneralInfoSection = ({
  fields,
  values,
  errors,
  touched,
  handleChange,
  setFieldValue,
  activeStep,
  setActiveStep,
  steps,
  handleNext,
  handleBack,
}) => {
  const categoryField = fields.flat().find((field) => field.name === "category");
  const nonCategoryFields = fields
    .flat()
    .filter((field) => field.name !== "category" && field.name !== "siblingInformation");
  const siblingField = fields.flat().find((field) => field.name === "siblingInformation");
 
  const groupedRows = [];
  for (let i = 0; i < nonCategoryFields.length; i += 3) {
    groupedRows.push(nonCategoryFields.slice(i, i + 3));
  }
 
  const addSibling = (push) => {
    push({
      fullName: "",
      relationType: "",
      class: "",
      schoolName: "",
      gender: "",
    });
  };
 
  return (
    <div className={styles.General_Info_Section_general_form_section}>
      <div className={styles.General_Info_Section_general_section_box}>
        <div className={styles.General_Info_Section_general_form_grid}>
          {/* Category */}
          <div className={styles.General_Info_Section_general_form_row}>
            {categoryField ? (
              <div className={styles.General_Info_Section_general_category_container}>
                <div className={styles.General_Info_Section_general_field_label_wrapper}>
                  <span className={styles.General_Info_Section_general_field_label}>
                    {categoryField.label}
                  </span>
                  <div className={styles.General_Info_Section_general_line}></div>
                </div>
                <div className={styles.General_Info_Section_general_category_options}>
                  {categoryField.options.map((option, i) => (
                    <label
                      key={i}
                      className={
                        styles.General_Info_Section_general_category_label_wrapper
                      }
                    >
                      <input
                        type="radio"
                        name={categoryField.name}
                        value={option}
                        checked={values[categoryField.name] === option}
                        onChange={() => setFieldValue(categoryField.name, option)}
                        className={
                          styles.General_Info_Section_general_category_radio
                        }
                      />
                      <span
                        className={`${styles.General_Info_Section_general_category_label} ${
                          values[categoryField.name] === option
                            ? styles.General_Info_Section_general_category_active
                            : ""
                        }`}
                        onClick={() => setFieldValue(categoryField.name, option)}
                      >
                        <span
                          className={
                            styles.General_Info_Section_general_category_text_with_icon
                          }
                        >
                          {option === "SSC" && (
                            <figure
                              className={
                                styles.General_Info_Section_general_category_icon
                              }
                            >
                              <img
                                src={CashIcon}
                                alt="cash-icon"
                                style={{ width: "18px", height: "18px" }}
                              />
                            </figure>
                          )}
                          {option === "Other" && (
                            <figure
                              className={
                                styles.General_Info_Section_general_category_icon
                              }
                            >
                              <img
                                src={DDIcon}
                                alt="dd-icon"
                                style={{ width: "18px", height: "18px" }}
                              />
                            </figure>
                          )}
                          {option}
                        </span>
                      </span>
                    </label>
                  ))}
                </div>
                {touched[categoryField.name] && errors[categoryField.name] && (
                  <div className={styles.General_Info_Section_general_error}>
                    {errors[categoryField.name]}
                  </div>
                )}
              </div>
            ) : (
              <div
                className={styles.General_Info_Section_general_empty_field}
              ></div>
            )}
            <div className={styles.General_Info_Section_general_empty_field}></div>
            <div className={styles.General_Info_Section_general_empty_field}></div>
          </div>
 
          {/* Other Fields */}
          {groupedRows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className={styles.General_Info_Section_general_form_row}
            >
              {row.map((field, index) => {
                if (field.type === "select") {
                  return (
                    <div
                      key={index}
                      className={styles.General_Info_Section_general_form_field}
                    >
                      <Dropdown
                        dropdownname={field.label}
                        name={field.name}
                        results={field.options}
                        value={values[field.name] || ""}
                        onChange={(e) =>
                          setFieldValue(field.name, e.target.value)
                        }
                        error={touched[field.name] && errors[field.name]}
                      />
                      {touched[field.name] && errors[field.name] && (
                        <div className={styles.General_Info_Section_general_error}>
                          {errors[field.name]}
                        </div>
                      )}
                    </div>
                  );
                } else if (field.type === "radio" && field.name === "gender") {
                  return (
                    <div
                      key={index}
                      className={
                        styles.General_Info_Section_general_gender_container
                      }
                    >
                      <div
                        className={
                          styles.General_Info_Section_general_field_label_wrapper
                        }
                      >
                        <span
                          className={styles.General_Info_Section_general_field_label}
                        >
                          {field.label}
                        </span>
                      </div>
                      <div
                        className={
                          styles.General_Info_Section_general_gender_options
                        }
                      >
                        {field.options.map((option, i) => (
                          <label
                            key={i}
                            className={
                              styles.General_Info_Section_general_gender_label_wrapper
                            }
                          >
                            <input
                              type="radio"
                              name={field.name}
                              value={option}
                              checked={values[field.name] === option}
                              onChange={() =>
                                setFieldValue(field.name, option)
                              }
                              className={
                                styles.General_Info_Section_general_gender_radio
                              }
                            />
                            <span
                              className={`${styles.General_Info_Section_general_gender_label} ${
                                values[field.name] === option
                                  ? styles.General_Info_Section_general_gender_active
                                  : ""
                              }`}
                              onClick={() =>
                                setFieldValue(field.name, option)
                              }
                            >
                              {option}
                            </span>
                          </label>
                        ))}
                      </div>
                      {touched[field.name] && errors[field.name] && (
                        <div className={styles.General_Info_Section_general_error}>
                          {errors[field.name]}
                        </div>
                      )}
                    </div>
                  );
                } else {
                  return (
                    <div
                      key={index}
                      className={styles.General_Info_Section_general_form_field}
                    >
                      <Inputbox
                        label={field.label}
                        id={field.name}
                        name={field.name}
                        placeholder={field.placeholder}
                        value={values[field.name] || ""}
                        onChange={handleChange}
                        type={field.type || "text"}
                        error={touched[field.name] && errors[field.name]}
                      />
                      {touched[field.name] && errors[field.name] && (
                        <div className={styles.General_Info_Section_general_error}>
                          {errors[field.name]}
                        </div>
                      )}
                    </div>
                  );
                }
              })}
              {row.length < 3 &&
                Array.from({ length: 3 - row.length }, (_, padIndex) => (
                  <div
                    key={`pad-${rowIndex}-${padIndex}`}
                    className={styles.General_Info_Section_general_empty_field}
                  ></div>
                ))}
            </div>
          ))}
 
          {/* Sibling Section */}
          {siblingField && (
            <div
              key="sibling"
              className={styles.General_Info_Section_general_form_row}
            >
              <div
                className={`${styles.General_Info_Section_general_sibling_container} ${styles.General_Info_Section_general_full_width}`}
              >
                <div
                  className={styles.General_Info_Section_general_field_label_wrapper}
                >
                  <span
                    className={styles.General_Info_Section_general_field_label}
                  >
                    {siblingField.label}
                  </span>
                  <div
                    className={styles.General_Info_Section_general_line}
                  ></div>
                </div>
 
             <FieldArray
  name="siblingInformation"
  render={({ push, remove }) => (
    <div className={styles.siblingContainer}>
      {values.siblingInformation && values.siblingInformation.length > 0 ? (
        values.siblingInformation.map((sibling, i) => (
          <div key={i} className={styles.siblingBox}>
            {/* Header with Clear + Close */}
            <div className={styles.siblingHeader}>
              <span className={styles.siblingTag}>Sibling {i + 1}</span>
              <div className={styles.actionBtns}>
                <button
                  type="button"
                  className={styles.clearBtn}
                  onClick={() =>
                    setFieldValue(`siblingInformation.${i}`, {
                      fullName: "",
                      relationType: "",
                      class: "",
                      schoolName: "",
                      gender: "",
                    })
                  }
                >
                  Clear
                </button>
                <button
                  type="button"
                  className={styles.closeBtn}
                  onClick={() => remove(i)}
                >
                  ✕
                </button>
              </div>
            </div>
 
            {/* Inputs */}
            <div className={styles.siblingFields}>
              <Inputbox
                label="Full Name"
                name={`siblingInformation.${i}.fullName`}
                placeholder="Enter Full Name"
                value={sibling.fullName}
                onChange={handleChange}
                error={
                  touched.siblingInformation?.[i]?.fullName &&
                  errors.siblingInformation?.[i]?.fullName
                }
              />
              <Dropdown
                dropdownname="Relation Type"
                name={`siblingInformation.${i}.relationType`}
                results={["Brother", "Sister", "Other"]}
                value={sibling.relationType}
                onChange={(e) =>
                  setFieldValue(
                    `siblingInformation.${i}.relationType`,
                    e.target.value
                  )
                }
                error={
                  touched.siblingInformation?.[i]?.relationType &&
                  errors.siblingInformation?.[i]?.relationType
                }
              />
              <Dropdown
                dropdownname="Select Class"
                name={`siblingInformation.${i}.class`}
                results={["1st", "2nd", "3rd", "4th"]}
                value={sibling.class}
                onChange={(e) =>
                  setFieldValue(
                    `siblingInformation.${i}.class`,
                    e.target.value
                  )
                }
                error={
                  touched.siblingInformation?.[i]?.class &&
                  errors.siblingInformation?.[i]?.class
                }
              />
              <Inputbox
                label="School Name"
                name={`siblingInformation.${i}.schoolName`}
                placeholder="Enter School Name"
                value={sibling.schoolName}
                onChange={handleChange}
                error={
                  touched.siblingInformation?.[i]?.schoolName &&
                  errors.siblingInformation?.[i]?.schoolName
                }
              />
              <Dropdown
                dropdownname="Gender"
                name={`siblingInformation.${i}.gender`}
                results={["Male", "Female"]}
                value={sibling.gender}
                onChange={(e) =>
                  setFieldValue(
                    `siblingInformation.${i}.gender`,
                    e.target.value
                  )
                }
                error={
                  touched.siblingInformation?.[i]?.gender &&
                  errors.siblingInformation?.[i]?.gender
                }
              />
            </div>
          </div>
        ))
      ) : (
        <div>
     
        </div>
      )}
 
      {/* Add New Sibling */}
      <button
        type="button"
        className={styles.addSiblingBtn}
        onClick={() => addSibling(push)}
      >
        + Add Sibling
      </button>
    </div>
  )}
/>
 
              </div>
              <div
                className={styles.General_Info_Section_general_empty_field}
              ></div>
              <div
                className={styles.General_Info_Section_general_empty_field}
              ></div>
            </div>
          )}
        </div>
 
        {/* Next Step */}
        <div
          className={styles.General_Info_Section_general_form_actions}
          style={{ justifyContent: "center", marginTop: "20px" }}
        >
          <Button
            type="button"
            onClick={handleNext}
            sx={{
              backgroundColor: "#3425FF",
              color: "#fff",
              "&:hover": {
                backgroundColor: "#3425FF",
              },
              padding: "10px 20px",
            }}
          >
            Proceed to Add Concession
            <img
              src={TrendingUpIcon}
              alt="finish-icon"
              style={{ width: "18px", height: "18px" }}
            />
          </Button>
        </div>
      </div>
    </div>
  );
};
 
export default GeneralInfoSection;
 