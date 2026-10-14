"use client";

import React from "react";
import ReactDatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export type DatePickerProps = {
  selected?: Date | null;
  onChange?: (date: Date | null) => void;
  span?: string;
  showTimeSelect?: boolean;
  timeInputLabel?: string;
  dateFormat?: string;
  className?: string;
  wrapperClassName?: string;
  minDate?: Date;
  maxDate?: Date;
  disabled?: boolean;
  isClearable?: boolean;
};

export function DatePicker({
  selected,
  onChange,
  span,
  showTimeSelect = false,
  timeInputLabel = "Time:",
  dateFormat = "MM/dd/yyyy hh:mm aa",
  className,
  wrapperClassName,
  minDate,
  maxDate,
  disabled,
  isClearable,
}: DatePickerProps) {
  return (
    <ReactDatePicker
      selected={selected}
      onChange={onChange}
      showTimeSelect={showTimeSelect}
      timeInputLabel={timeInputLabel}
      dateFormat={dateFormat}
      placeholderText={span}
      wrapperClassName={wrapperClassName}
      className={className}
      minDate={minDate}
      maxDate={maxDate}
      disabled={disabled}
      isClearable={isClearable}
    />
  );
}

export default DatePicker;
