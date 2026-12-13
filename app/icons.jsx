const paths = {
  arrowDown: <><path d="M12 4v15"/><path d="m6 13 6 6 6-6"/></>,
  arrowUpRight: <><path d="M6 18 18 6"/><path d="M8 6h10v10"/></>,
  calendar: <><rect x="3.5" y="5.5" width="17" height="15" rx="2"/><path d="M7.5 3v5m9-5v5m-13 2.5h17m-11 4.5h5m-2.5-2.5v5"/></>,
  date: <><rect x="3.5" y="5.5" width="17" height="15" rx="2"/><path d="M7.5 3v5m9-5v5m-13 2.5h17m-11 4h1m3 0h1"/></>,
  pin: <><path d="M19 10c0 4.1-7 10-7 10S5 14.1 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.1"/></>,
  share: <><path d="M12 15V3m-4 4 4-4 4 4"/><path d="M6 11H4v9h16v-9h-2"/></>,
  phone: <path d="M7.5 3.5H4.7c-.9 0-1.4.7-1.4 1.6A17.1 17.1 0 0 0 19 20.7c.9 0 1.6-.5 1.6-1.4v-2.8l-4.4-2-1.8 2.1a13.4 13.4 0 0 1-7-7l2.1-1.8-2-4.3Z"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  link: <><path d="m10 14 4-4m-6 6-1 1a3.5 3.5 0 0 1-5-5l4-4a3.5 3.5 0 0 1 5 0m2 8a3.5 3.5 0 0 0 5 0l4-4a3.5 3.5 0 0 0-5-5l-1 1" transform="translate(1 0) scale(.92 1)"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  mail: <><rect x="2.8" y="5" width="18.4" height="14" rx="2"/><path d="m3.5 6.5 8.5 6 8.5-6"/></>,
  heart: <path d="M12 20S3 14.9 3 9a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1c0 5.9-9 11-9 11Z"/>,
};

export function Icon({ name, size = 20, className }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

export function Sparkle({ size = 20, className }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c.9 8.3 3.7 11.1 12 12-8.3.9-11.1 3.7-12 12C11.1 15.7 8.3 12.9 0 12 8.3 11.1 11.1 8.3 12 0Z"/></svg>;
}

export function Rosette({ size = 48, className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth=".85" aria-hidden="true">
      <path d="m24 1 5.9 8.8 10.4-2.1-2.1 10.4L47 24l-8.8 5.9 2.1 10.4-10.4-2.1L24 47l-5.9-8.8-10.4 2.1 2.1-10.4L1 24l8.8-5.9L7.7 7.7l10.4 2.1L24 1Z"/>
      <path d="M24 10.5 28 20l9.5 4-9.5 4-4 9.5L20 28l-9.5-4 9.5-4 4-9.5Z"/>
      <circle cx="24" cy="24" r="2.6"/>
    </svg>
  );
}
