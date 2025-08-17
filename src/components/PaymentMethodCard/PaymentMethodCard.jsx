import React, { useMemo, useState } from "react";
import "./PaymentMethodCard.css";
import { Images } from "../../constants/Images";
import PMButton from "../PMButton";

export default function PaymentMethodCard({
  methods,
  onChange,
  onContinue,
  continueDisabled,
}) {
  const defaultMethods = useMemo(
    () => [
      { name: "Visa", selected: true },
      { name: "MasterCard", selected: false },
      { name: "Paypal", selected: false },
    ],
    []
  );

  const [items, setItems] = useState(
    methods?.length ? methods : defaultMethods
  );

  const getIcon = (name) => {
    if (name === "Visa") return Images.VisaIcon;
    if (name === "MasterCard") return Images.MasterCardIcon;
    if (name === "PayPal" || name === "Paypal") return Images.PayPalIcon;
    return null;
  };

  const IconRenderer = ({ source, alt }) => {
    if (!source) return null;
    if (typeof source === "string") {
      return <img src={source} alt={alt} className="pm-logo" />;
    }
    const SvgComp = source;
    return <SvgComp aria-label={alt} className="pm-logo-svg" />;
  };

  const select = (name) => {
    setItems((arr) => arr.map((m) => ({ ...m, selected: m.name === name })));
    onChange?.(name);
  };

  const disabled = continueDisabled ?? !items.some((m) => m.selected);

  return (
    <div className="pm-panel">
      <h2 className="pm-title">
        Select the Payment method
        <br />
        you want to use
      </h2>

      <div className="pm-list">
        {items.map((m) => {
          const selected = !!m.selected;
          return (
            <button
              key={m.name}
              type="button"
              className={`pm-row ${selected ? "selected" : ""}`}
              onClick={() => select(m.name)}
            >
              <div className="pm-left">
                <IconRenderer source={getIcon(m.name)} alt={`${m.name} icon`} />
                <span className="pm-name">{m.name}</span>
              </div>

              <span
                className={`pm-radio ${selected ? "checked" : ""}`}
                aria-hidden
              />
              <span className="sr-only">
                {selected ? "Selected" : "Not selected"}
              </span>
            </button>
          );
        })}
      </div>

      <div className="button-container">
        <PMButton type="filled" onClick={onContinue}>
          CONTINUE
        </PMButton>
      </div>
    </div>
  );
}
