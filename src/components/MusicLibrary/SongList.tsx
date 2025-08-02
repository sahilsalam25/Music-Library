import React, { useMemo } from 'react';
import { Song, FilterOptions } from '../../types';
import SongCard from './SongCard';

interface SongListProps {
  songs: Song[];
  filters: FilterOptions;
  onDeleteSong?: (id: string) => void;
}

const SongList: React.FC<SongListProps> = ({ songs, filters, onDeleteSong }) => {
  const processedSongs = useMemo(() => {
    // Filter songs based on search
    let filteredSongs = songs.filter(song => {
      const searchTerm = filters.search.toLowerCase();
      return (
        song.title.toLowerCase().includes(searchTerm) ||
        song.artist.toLowerCase().includes(searchTerm) ||
        song.album.toLowerCase().includes(searchTerm)
      );
    });

    // Sort songs
    filteredSongs.sort((a, b) => {
      let aValue: string | number;
      let bValue: string | number;

      switch (filters.sortBy) {
        case 'title':
          aValue = a.title.toLowerCase();
          bValue = b.title.toLowerCase();
          break;
        case 'artist':
          aValue = a.artist.toLowerCase();
          bValue = b.artist.toLowerCase();
          break;
        case 'album':
          aValue = a.album.toLowerCase();
          bValue = b.album.toLowerCase();
          break;
        case 'year':
          aValue = a.year;
          bValue = b.year;
          break;
        default:
          return 0;
      }

      if (aValue < bValue) return filters.sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return filters.sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    // Group songs if needed
    if (filters.groupBy === 'none') {
      return { ungrouped: filteredSongs };
    }

    return filteredSongs.reduce((groups, song) => {
      const key = filters.groupBy === 'artist' ? song.artist : song.album;
      if (!groups[key]) {
        groups[key] = [];
      }
      groups[key].push(song);
      return groups;
    }, {} as Record<string, Song[]>);
  }, [songs, filters]);

  const totalSongs = Object.values(processedSongs).reduce((total, group) => total + group.length, 0);

  if (totalSongs === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-lg mb-2">No songs found</div>
        <div className="text-gray-500 text-sm">
          {filters.search ? 'Try adjusting your search terms' : 'No songs in your library yet'}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">
          {totalSongs} song{totalSongs !== 1 ? 's' : ''} found
        </h2>
      </div>

      {filters.groupBy === 'none' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {processedSongs.ungrouped?.map(song => (
            <SongCard
              key={song.id}
              song={song}
              onDelete={onDeleteSong}
            />
          ))}
        </div>
      ) : (
        <div className="space-y-8">
          {Object.entries(processedSongs)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([groupName, groupSongs]) => (
              <div key={groupName}>
                <h3 className="text-xl font-bold text-gray-800 mb-4 pb-2 border-b border-gray-200">
                  {groupName} ({groupSongs.length} song{groupSongs.length !== 1 ? 's' : ''})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {groupSongs.map(song => (
                    <SongCard
                      key={song.id}
                      song={song}
                      onDelete={onDeleteSong}
                    />
                  ))}
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
};

export default SongList;