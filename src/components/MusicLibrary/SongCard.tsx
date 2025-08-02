import React from 'react';
import { Music, Clock, Calendar, Trash2 } from 'lucide-react';
import { Song } from '../../types';
import { useAuth } from '../../contexts/AuthContext';

interface SongCardProps {
  song: Song;
  onDelete?: (id: string) => void;
}

const SongCard: React.FC<SongCardProps> = ({ song, onDelete }) => {
  const { user } = useAuth();
  const canDelete = user?.role === 'admin' && onDelete;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow group">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3 flex-1">
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2 rounded-lg flex-shrink-0">
            <Music className="w-5 h-5 text-white" />
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 truncate">{song.title}</h3>
            <p className="text-purple-600 font-medium truncate">{song.artist}</p>
            <p className="text-gray-600 text-sm truncate">{song.album}</p>
            
            <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>{song.duration}</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                <span>{song.year}</span>
              </div>
            </div>
          </div>
        </div>

        {canDelete && (
          <button
            onClick={() => onDelete(song.id)}
            className="opacity-0 group-hover:opacity-100 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
            title="Delete song"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

export default SongCard;