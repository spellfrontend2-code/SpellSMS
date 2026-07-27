function LocationMap() {
  const address = "Spell Innovation, Kathmandu 44600, Nepal";
  const encodedAddress = encodeURIComponent(address);
  return (
    <div className="h-full w-full">
      <iframe
        src={`https://www.google.com/maps?q=${encodedAddress}&output=embed`}
        width="100%"
        height="450"
          style={{
    border: 0,
    borderRadius: "10px",
  }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>

    </div>
  );
}
export default LocationMap