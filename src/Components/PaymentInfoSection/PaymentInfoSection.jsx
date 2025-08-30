import React from "react";
import Inputbox from "../../Widgets/Inputbox/Input_box";
import { Button } from "@mui/material";
import TrendingUpIcon from "../../Asserts/ApplicationStatus/Trending up.svg";
import Cash from "../../Asserts/ApplicationStatus/Cash (1).svg";
import DD from "../../Asserts/ApplicationStatus/DD (1).svg";
import Debit from "../../Asserts/ApplicationStatus/Debit Card.svg";
import Cheque from "../../Asserts/ApplicationStatus/Cheque (1).svg";
import styles from "./PaymentInfoSection.module.css";

const PaymentInfoSection = ({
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
  onFinish,
  onContinue,
  finishDisabled,
}) => {
  const renderPaymentModes = (name, setFieldValue) => {
    const selected = values[name] || "Cash";
    const modes = [
      { label: "Cash", icon: Cash },
      { label: "DD", icon: DD },
      { label: "Cheque", icon: Cheque },
      { label: "Credit/Debit Card", icon: Debit },
    ];

    return (
      <div className={styles.Payment_Info_Section_payment_category_options}>
        {modes.map((mode) => (
          <button
            key={mode}
            type="button"
            className={`${styles.Payment_Info_Section_payment_category_label} ${selected === mode.label ? styles.Payment_Info_Section_active : ""}`}
            onClick={() => {
              setFieldValue(name, mode.label);
            }}
          >
  <img src={mode.icon} alt={mode.label} className={styles.paymentIcon} />
            <span className={styles.Payment_Info_Section_payment_category_text}>{mode.label}</span>
          </button>
        ))}
      </div>
    );
  };

  const renderInput = (field) => {
    if (field.type === "custom") {
      return (
        <div key={field.name} className={styles.Payment_Info_Section_payment_input_group}>
          <div className={styles.Payment_Info_Section_payment_field_label_wrapper}>
            <label className={`${styles.Payment_Info_Section_payment_form_label} ${styles.Payment_Info_Section_payment_fw_semibold} ${styles.Payment_Info_Section_payment_small_label}`} htmlFor={field.name}>
              {field.label}
            </label>
            <div className={styles.Payment_Info_Section_payment_line}></div>
          </div>
          {renderPaymentModes(field.name, setFieldValue)}
          {touched[field.name] && errors[field.name] && (
            <span className={styles.Payment_Info_Section_payment_error_message}>{errors[field.name]}</span>
          )}
        </div>
      );
    } else if (field.type === "checkbox") {
      return (
        <div key={field.name} className={styles.Payment_Info_Section_payment_checkbox_group}>
  <label
    className={`${styles.Payment_Info_Section_payment_form_label} ${styles.Payment_Info_Section_payment_small_label}`}
    htmlFor={field.name}
  >
    {field.label}
  </label>

  <label className={styles.squareCheckbox}>
  <input
    type="checkbox"
    name={field.name}
    checked={values[field.name]}
    onChange={handleChange}
  />
  <span className={styles.checkmark}></span>
</label>

  {touched[field.name] && errors[field.name] && (
    <span className={styles.Payment_Info_Section_payment_error_message}>
      {errors[field.name]}
    </span>
  )}
</div>

      );
    } else {
      return (
        <div key={field.name} className={styles.Payment_Info_Section_payment_inputbox_wrapper}>
          <label className={styles.Payment_Info_Section_payment_form_label} htmlFor={field.name}>
            {field.label}
          </label>
          <Inputbox
            id={field.name}
            name={field.name}
            type={field.type}
            placeholder={field.placeholder || `Enter ${field.label}`}
            value={values[field.name]}
            onChange={handleChange}
            error={touched[field.name] && errors[field.name]}
          />
          {touched[field.name] && errors[field.name] && (
            <span className={styles.Payment_Info_Section_payment_error_message}>{errors[field.name]}</span>
          )}
        </div>
      );
    }
  };

  return (
    <div className={styles.Payment_Info_Section_payment_info_section}>
      <div className={styles.Payment_Info_Section_payment_section_header}>
        <div className={styles.Payment_Info_Section_payment_header_content}>
          {fields.flat().map((field) => field.name === "payMode" && renderInput(field))}
        </div>
      </div>

      <div className={styles.Payment_Info_Section_payment_form_grid}>
        {fields
          .flat()
          .map(
            (field) =>
              field.name !== "payMode" &&
              field.name !== "appFeeReceived" &&
              field.name !== "appFeePayMode" &&
              field.name !== "appFeePayDate" &&
              field.name !== "appFeeAmount" &&
              field.name !== "appFeeReceiptNo" &&
              renderInput(field)
          )
          .reduce((rows, item, index) => {
            if (index % 3 === 0) rows.push([]);
            rows[rows.length - 1].push(item);
            return rows;
          }, [])
          .map((row, rowIndex) => (
            <div key={rowIndex} className={styles.Payment_Info_Section_payment_form_row}>
              {row}
              {row.length < 3 &&
                Array.from({ length: 3 - row.length }).map((_, padIndex) => (
                  <div key={`pad-${rowIndex}-${padIndex}`} className={styles.Payment_Info_Section_payment_empty_field}></div>
                ))}
            </div>
          ))}
      </div>

      {fields.flat().map((field) => field.name === "appFeeReceived" && renderInput(field))}

      {values.appFeeReceived && (
        <>
          <div className={styles.Payment_Info_Section_payment_app_fee_section}>
            <div className={styles.Payment_Info_Section_payment_header_content}>
              {fields.flat().map((field) => field.name === "appFeePayMode" && renderInput(field))}
              <div className={styles.Payment_Info_Section_payment_special_concession_block}>
                <h6 className={styles.Payment_Info_Section_payment_concession_value}>0</h6>
                <span className={styles.Payment_Info_Section_payment_concession_label}>Application Special Concession Value</span>
              </div>
            </div>
          </div>

          <div className={styles.Payment_Info_Section_payment_form_grid}>
            {fields
              .flat()
              .map(
                (field) =>
                  (field.name === "appFeePayDate" ||
                    field.name === "appFeeAmount" ||
                    field.name === "appFeeReceiptNo") &&
                  renderInput(field)
              )
              .reduce((rows, item, index) => {
                if (index % 3 === 0) rows.push([]);
                rows[rows.length - 1].push(item);
                return rows;
              }, [])
              .map((row, rowIndex) => (
                <div key={rowIndex} className={styles.Payment_Info_Section_payment_form_row}>
                  {row}
                  {row.length < 3 &&
                    Array.from({ length: 3 - row.length }).map((_, padIndex) => (
                      <div key={`pad-${rowIndex}-${padIndex}`} className={styles.Payment_Info_Section_payment_empty_field}></div>
                    ))}
                </div>
              ))}
          </div>
        </>
      )}
      <div className={styles.Payment_Info_Section_payment_form_actions}>
        <Button
          variant="outlined"
          type="button"
          onClick={() => (onContinue ? onContinue() : handleBack())}
          disabled={activeStep === 0}
          sx={{
            padding: "12px 24px",
            borderRadius: "10px",
            borderColor: "#3425FF",
            color: "#3425FF",
            fontSize: "14px",
            textTransform: "none",
            fontWeight: 500,
            "&:hover": {
              borderColor: "#2a1fd6",
              backgroundColor: "#f5f5ff",
            },
          }}
        >
          Continue to Confirmation
        </Button>
        <Button
          variant="contained"
          type="button"
          onClick={() => (onFinish ? onFinish() : handleNext())}
          disabled={finishDisabled}
          sx={{
            padding: "12px 28px",
            borderRadius: "10px",
            backgroundColor: "#3425FF",
            fontSize: "14px",
            textTransform: "none",
            fontWeight: 500,
            display: "flex",
            alignItems: "center",
            gap: "8px",
            "&:hover": {
              backgroundColor: "#2a1fd6",
            },
          }}
        >
          Finish
          <img src={TrendingUpIcon} alt="finish-icon" style={{ width: "18px", height: "18px" }} />
        </Button>
      </div>
    </div>
  );
};

export default PaymentInfoSection;