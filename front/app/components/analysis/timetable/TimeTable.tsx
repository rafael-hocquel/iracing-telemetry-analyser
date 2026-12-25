import React from "react";

type TimeTableProps = {
  sessionName: string;
};

const TimeTable = ({ sessionName }: TimeTableProps) => {
  const getAllLaps = async () => {
    const res = await fetch(`/api/sessions/${sessionName}/laps`);

    if (!res.ok) {
    }
  };

  return (
    <table>
      <tr>
        <th>Lap</th>
        <th>Time</th>
        <th>S1</th>
        <th>S2</th>
        <th>S3</th>
        <th>Gap</th>
        <th>Status</th>
      </tr>
    </table>
  );
};

export default TimeTable;
