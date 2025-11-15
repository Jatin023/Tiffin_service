import React, { useEffect, useState } from 'react';
import API from '../api/axios';
import { Link } from 'react-router-dom';

export default function TiffinList(){
  const [list, setList] = useState([]);
  useEffect(()=> {
    API.get('/tiffins').then(res=> setList(res.data));
  }, []);
  return (
    <div>
      <h2>Available Tiffin Centers</h2>
      {list.map(t => (
        <div key={t._id}>
          <h3>{t.name}</h3>
          <p>{t.location}</p>
          <p>Contact: {t.contactNumber}</p>
          <Link to={`/tiffin/${t._id}`}>View</Link>
        </div>
      ))}
    </div>
  );
}
