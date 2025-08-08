import React from 'react'
import { X } from 'lucide-react';

const ProgramModel = () => {
  return (
    <div className='fixed inset-0 bg-opacity-30 backdrop-blur-sm flex justify-center'>
      <ul className='mt-10 flex flex-col gap-5'>
        <li>- Activities like painting, coloring, play dough, and music help children explore their imagination and develop fine motor skills
        </li>
        <li>- Story time, rhyming games, letter recognition, and simple vocabulary-building foster early communication and reading skills.
        </li>
        <li>- Sorting objects by color or shape, counting exercises, puzzles, and pattern games encourage logical thinking and number sense.
        </li>
        <li>Outdoor play, obstacle courses, dance, and basic exercises improve coordination, balance, and gross motor skills.</li>
        <li>Group activities, role-playing, sharing games, and daily routines support cooperation, empathy, and self-regulation.</li>
      </ul>
    </div>
  );
};

export default ProgramModel;