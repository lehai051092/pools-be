export const curatorMock = {
  getList: [
    {
      id: 3,
      name: 'CuratorXX',
      avatar: 'https://avatar.url',
      bio: 'bio',
      social_links: [
        {
          url: 'https://twitter.com/example1',
          name: 'twitter',
        },
      ],
      pools: [
        {
          id: 23,
          project_name: 'pool21',
          ticker: 'pool21',
          chain: 'string',
          start_date: '2024-05-29T14:48:00.000Z',
        },
      ],
    },
    {
      id: 4,
      name: 'curatorYY',
      avatar: 'https://avatar.url',
      bio: 'bio',
      social_links: [
        {
          url: 'https://twitter.com/example2',
          name: 'twitter',
        },
      ],
      pools: [],
    },
  ],
  getAll: [
    {
      id: 3,
      name: 'CuratorXX',
      avatar: 'https://avatar.url',
    },
    {
      id: 4,
      name: 'curatorYY',
      avatar: 'https://avatar.url',
    },
  ],
};
