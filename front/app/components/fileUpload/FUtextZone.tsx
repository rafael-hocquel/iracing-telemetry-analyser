const FUtextZone = () => {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="font-extrabold text-5xl">Drop a stint CSV file</h2>
      <p className="text-secondary text-lg tracking-tight">
        The file can contain several stints.
        <br /> You will then choose the stint, the lap to analyse and the
        reference lap.
      </p>
    </div>
  );
};

export default FUtextZone;
