export default function Input({
  label,
  // setCustomer,
  customerProperty,
  ...props
}) {
  return (
    <p className="control">
      <label htmlFor={customerProperty}>{label}</label>
      <input
        name={customerProperty}
        id={customerProperty}
        {...props}
        // onChange={(e) =>
        //   setCustomer((prev) => ({
        //     ...prev,
        //     [customerProperty]: e.target.value,
        //   }))
        // }
        required
      ></input>
    </p>
  );
}
