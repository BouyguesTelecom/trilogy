import { Box, BoxContent } from '@/components/box'
import { Card, CardContent } from '@/components/card'
import { Column } from '@/components/columns'
import { ComponentName } from '@/components/enumsComponentsName'
import { FlexBox } from '@/components/flex-box'
import { Icon } from '@/components/icon'
import { Image } from '@/components/image'
import { Text, TextLevels } from '@/components/text'
import { useTrilogyContext } from '@/context/TrilogyContext'
import { hashClass } from '@/helpers/hashClassesHelpers'
import { Align } from '@/objects/facets/Alignable'
import { TypographyBold } from '@/objects/Typography/TypographyBold'
import clsx from 'clsx'
import { forwardRef } from 'react'
import { PromptFileProps, PromptFileRef } from '@/components/prompt/files/file/PromptFileProps'

/**
 * PromptFile Component
 * Attached file of a prompt, shown as an image preview or a document card with a delete icon.
 * @param name {string} Display name of the file, also the alternative text of the image preview
 * @param type {'image' | string} File type. `image` displays an image preview, any other value displays a document card showing this type.
 * @param src {string | number} Source of the image preview, only used when `type` is `image`
 * @param onDelete {(e?: OnClickEvent) => void} Called with the click (Web) or press (Native) event when the delete icon is clicked
 * @param accessibilityLabel {string} No effect: not forwarded to the rendered elements
 * @param testId {string} No effect: not forwarded to the rendered elements
 * @param id {string} No effect: not forwarded to the rendered elements
 * @param className {string} No effect: not forwarded to the rendered elements
 */
const PromptFile = forwardRef<PromptFileRef, PromptFileProps>(({ onDelete, src, name, type }, ref) => {
  const { styled } = useTrilogyContext()
  const classesImgContainer = hashClass(styled, clsx('prompt-files-file'))
  const classesImg = clsx('prompt-files-img')

  if (type === 'image') {
    return (
      <div className={classesImgContainer} ref={ref}>
        <Image src={src} alt={name} className={classesImg} height={64} width={64} />
        <Icon name='tri-times' className='prompt-files-delete prompt-files-delete-img' onClick={onDelete} />
      </div>
    )
  }

  return (
    <Column narrow ref={ref}>
      <Card flat className='prompt-files-doc prompt-files-file'>
        <CardContent className='prompt-files-doc-card-content'>
          <FlexBox align={Align.CENTER}>
            <Box backgroundColor='MAIN_FADE' className='prompt-files-doc-preview'>
              <BoxContent>
                <Icon name='tri-file-attached' />
              </BoxContent>
            </Box>
            <FlexBox direction='column' className='prompt-files-doc-preview-content'>
              <FlexBox align={Align.CENTER}>
                <Text
                  typo={[TypographyBold.TEXT_WEIGHT_BOLD]}
                  level={TextLevels.THREE}
                  className='prompt-files-file-name'
                >
                  {name}
                </Text>
                <Icon name='tri-times' className='prompt-files-delete' onClick={onDelete} />
              </FlexBox>
              <Text level={TextLevels.FOUR}>{type}</Text>
            </FlexBox>
          </FlexBox>
        </CardContent>
      </Card>
    </Column>
  )
})

PromptFile.displayName = ComponentName.PromptFile
export default PromptFile
