import { Box, Typography } from '@mui/material';
import React, { memo } from 'react';
import moment from 'moment';
import { fileFormat } from '../../lib/features';
import RenderAttachments from './RenderAttachments';
import { motion } from 'framer-motion';
import {
  borderSubtle,
  bubbleMine,
  bubbleTheirs,
  info,
  textPrimary,
  textSecondary,
} from '../../constants/colors';

const MessageComponent = ({ message, user }) => {
  const { sender, content, attachments = [], createdAt } = message;

  const timeAgo = moment(createdAt).fromNow();
  const sameSender = sender?._id === user?._id;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      style={{
        alignSelf: sameSender ? 'flex-end' : 'flex-start',
        background: sameSender ? bubbleMine : bubbleTheirs,
        color: sameSender ? '#fff' : textPrimary,
        border: sameSender ? 'none' : `1px solid ${borderSubtle}`,
        borderRadius: sameSender
          ? '1rem 1rem 0.25rem 1rem'
          : '1rem 1rem 1rem 0.25rem',
        padding: '0.6rem 0.9rem',
        marginBottom: '0.6rem',
        maxWidth: '75%',
        wordBreak: 'break-word',
        boxShadow: '0 2px 8px rgba(0,0,0,0.25)',
      }}
    >
      {/* Show sender's name if it's not the same user */}
      {!sameSender && (
        <Typography
          color={info}
          fontWeight="600"
          variant="caption"
          sx={{ display: 'block', marginBottom: '0.15rem' }}
        >
          {sender.name}
        </Typography>
      )}

      {/* Message text content */}
      {content && (
        <Typography
          variant="body1"
          sx={{
            color: sameSender ? '#fff' : textPrimary,
            fontSize: '0.95rem',
            lineHeight: 1.5,
            marginBottom: attachments.length > 0 ? '0.5rem' : 0,
          }}
        >
          {content}
        </Typography>
      )}

      {/* Attachments */}
      {attachments.length > 0 &&
        attachments.map((attachment, index) => {
          const url = attachment.url;
          const file = fileFormat(url);

          return (
            <Box key={index} sx={{ marginTop: 0.5 }}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                download
                style={{
                  color: sameSender ? '#fff' : textSecondary,
                  textDecoration: 'underline',
                }}
              >
                {RenderAttachments(file, url)}
              </a>
            </Box>
          );
        })}

      {/* Time */}
      <Typography
        variant="caption"
        sx={{
          display: 'block',
          textAlign: 'right',
          marginTop: '0.25rem',
          color: sameSender ? 'rgba(255,255,255,0.7)' : textSecondary,
          fontSize: '0.68rem',
        }}
      >
        {timeAgo}
      </Typography>
    </motion.div>
  );
};

export default memo(MessageComponent);
