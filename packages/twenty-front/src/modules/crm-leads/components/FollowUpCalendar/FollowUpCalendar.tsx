import styled from '@emotion/styled';
import { useState } from 'react';
import { useMutation } from '@apollo/client';
import { useFollowUpLeads } from '../../hooks/useFollowUpLeads';
import { SET_FOLLOW_UP } from '../../graphql/person-leads.queries';

const StyledCalendar = styled.div`
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const StyledHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const StyledTitle = styled.h2`
  font-size: ${({ theme }) => theme.font.size.lg};
  font-weight: ${({ theme }) => theme.font.weight.semiBold};
  color: ${({ theme }) => theme.font.color.primary};
  margin: 0;
`;

const StyledGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 1px;
  background: ${({ theme }) => theme.border.color.medium};
  border: 1px solid ${({ theme }) => theme.border.color.medium};
  border-radius: 8px;
  overflow: hidden;
`;

const StyledDayHeader = styled.div`
  padding: 8px;
  text-align: center;
  background: ${({ theme }) => theme.background.tertiary};
  font-size: ${({ theme }) => theme.font.size.xs};
  font-weight: ${({ theme }) => theme.font.weight.semiBold};
  color: ${({ theme }) => theme.font.color.tertiary};
  text-transform: uppercase;
`;

const StyledDay = styled.div<{ isToday: boolean; hasLeads: boolean; isCurrentMonth: boolean }>`
  min-height: 80px;
  padding: 6px;
  background: ${({ theme }) => theme.background.secondary};
  opacity: ${({ isCurrentMonth }) => isCurrentMonth ? 1 : 0.4};
  border-top: ${({ isToday, theme }) => isToday ? `2px solid ${theme.color.blue}` : 'none'};
`;

const StyledDayNum = styled.span<{ isToday: boolean }>`
  font-size: ${({ theme }) => theme.font.size.xs};
  font-weight: ${({ isToday, theme }) => isToday ? theme.font.weight.bold : theme.font.weight.regular};
  color: ${({ isToday, theme }) => isToday ? theme.color.blue : theme.font.color.secondary};
`;

const StyledLeadChip = styled.div`
  margin-top: 2px;
  padding: 2px 4px;
  border-radius: 3px;
  background: ${({ theme }) => theme.color.blue20};
  color: ${({ theme }) => theme.color.blue};
  font-size: 10px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
`;

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

type LeadNode = {
  id: string;
  name: { firstName: string; lastName: string };
  followUpDate: string;
};

export const FollowUpCalendar = () => {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const { leads } = useFollowUpLeads();
  const [setFollowUp] = useMutation(SET_FOLLOW_UP);

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  };

  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  };

  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDayOfMonth(viewYear, viewMonth);

  const leadsForDate = (date: Date) => {
    const ds = date.toDateString();
    return (leads as LeadNode[]).filter((l) => {
      if (!l.followUpDate) return false;
      return new Date(l.followUpDate).toDateString() === ds;
    });
  };

  const monthName = new Date(viewYear, viewMonth).toLocaleString('default', { month: 'long', year: 'numeric' });

  const cells: Array<{ date: Date | null; isCurrentMonth: boolean }> = [];

  // Previous month padding
  const prevDays = getDaysInMonth(viewYear, viewMonth - 1);
  for (let i = firstDay - 1; i >= 0; i--) {
    cells.push({ date: new Date(viewYear, viewMonth - 1, prevDays - i), isCurrentMonth: false });
  }

  // Current month
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ date: new Date(viewYear, viewMonth, d), isCurrentMonth: true });
  }

  // Next month padding
  const remaining = 42 - cells.length;
  for (let d = 1; d <= remaining; d++) {
    cells.push({ date: new Date(viewYear, viewMonth + 1, d), isCurrentMonth: false });
  }

  return (
    <StyledCalendar>
      <StyledHeader>
        <StyledTitle>Follow-up Calendar</StyledTitle>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button onClick={prevMonth}>←</button>
          <strong>{monthName}</strong>
          <button onClick={nextMonth}>→</button>
        </div>
      </StyledHeader>

      <StyledGrid>
        {DAYS.map((d) => <StyledDayHeader key={d}>{d}</StyledDayHeader>)}
        {cells.map(({ date, isCurrentMonth }, i) => {
          if (!date) return <StyledDay key={i} isToday={false} hasLeads={false} isCurrentMonth={false} />;
          const dayLeads = leadsForDate(date);
          const isToday = date.toDateString() === today.toDateString();

          return (
            <StyledDay key={i} isToday={isToday} hasLeads={dayLeads.length > 0} isCurrentMonth={isCurrentMonth}>
              <StyledDayNum isToday={isToday}>{date.getDate()}</StyledDayNum>
              {dayLeads.slice(0, 3).map((lead) => (
                <StyledLeadChip key={lead.id} title={`${lead.name?.firstName} ${lead.name?.lastName}`}>
                  {lead.name?.firstName} {lead.name?.lastName?.charAt(0)}.
                </StyledLeadChip>
              ))}
              {dayLeads.length > 3 && (
                <div style={{ fontSize: 10, color: 'gray' }}>+{dayLeads.length - 3} more</div>
              )}
            </StyledDay>
          );
        })}
      </StyledGrid>
    </StyledCalendar>
  );
};
